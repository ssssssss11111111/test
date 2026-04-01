import { ref, onMounted, onUnmounted } from 'vue';
function safeJsonParse(str) {
    try {
      return JSON.parse(str);
    } catch (e) {
//   console.error("Invalid JSON string:", e);
      return null; // 或者你可以返回一个默认值，例如：{}
    }
  }

class WebSocketService {
    constructor(uid, url) {
        console.log('socket start');
        this.uid = uid;
        this.url = url;
        this.socket = null;
        this.isAlive = false; // 用于判断心跳是否正常
        this.reconnectAttempts = 0; // 重连尝试次数
        this.MAX_RECONNECT_ATTEMPTS = 5; // 最大重连次数
        this.HEARTBEAT_INTERVAL = 30000; // 心跳间隔时间 (30秒)
        this.heartbeatTimer = null;
        this.reconnectTimer = null;
        this.bexit = false;

        this.connect();

    }

    connect() {
        this.socket = new WebSocket(this.url);

        this.socket.onopen = () => {
            const currentDate = new Date();
            console.log('WebSocket connection ok', currentDate.toISOString());
            this.reconnectAttempts = 0; // 成功连接后重置重试次数
            this.startHeartbeat(); // 开始心跳检测
        };

        this.socket.onmessage = (event) => {
            if (event.data.includes('pong')) {
                this.receivePong();
                return
            }
            let onk =   safeJsonParse(event.data)
            let retdata = event.data
        // console.log('wss recv',event.data);

            if (onk != null){
                // 是json
                retdata = onk;
                if (retdata.data !=null && retdata.data.uid != null){
                    window.dispatchEvent(new CustomEvent("wss_on_msg_" + this.uid+"_"+retdata.data.uid, {
                        detail: retdata,
                    }
                    ))
                    return
                } 
            }

            window.dispatchEvent(new CustomEvent("wss_on_msg_" + this.uid, {
                detail: retdata,
            }
            ))
            // 处理接收到的消息
        //   console.log('Message received:', retdata);
        };

        this.socket.onclose = () => {
            const currentDate = new Date();
            console.log('WebSocket connection closed', currentDate.toISOString());
            this.stopHeartbeat();
            if (!this.bexit) {
                this.attemptReconnect();
            }
        };

        this.socket.onerror = (error) => {
            console.error('WebSocket error:', error);
            
        };
    }

    startHeartbeat() {
        if (!this.heartbeatTimer) {
            this.heartbeatTimer = setInterval(() => {
                if (this.socket.readyState === WebSocket.OPEN) {
                    this.isAlive = false;
                    this.sendPing();
                }
            }, this.HEARTBEAT_INTERVAL);
        }
    }

    stopHeartbeat() {
        if (this.heartbeatTimer) {
            clearInterval(this.heartbeatTimer);
            this.heartbeatTimer = null;
        }
    }

    sendPing() {
        // this.socket.send(JSON.stringify({ type: 'ping' }));
        this.socket.send('ping');
        setTimeout(() => {
            if (!this.isAlive) {
                console.warn('WebSocket heartbeat failed, attempting to reconnect...');
                this.socket.close();
            }
        }, this.HEARTBEAT_INTERVAL / 2); // 如果没有pong响应，则关闭并重连
    }

    receivePong() {
        this.isAlive = true;
    }

    attemptReconnect() {
        if (this.reconnectAttempts < this.MAX_RECONNECT_ATTEMPTS) {
            this.reconnectAttempts++;
            const currentDate = new Date();
            console.log(`Attempting to reconnect (${this.reconnectAttempts})...`, currentDate.toISOString());
            this.reconnectTimer = setTimeout(() => {
                this.connect();
            }, 1000 * this.reconnectAttempts); // 指数退避算法
        } else {
            console.error('Max reconnect attempts reached');
        }
    }

    sendMessage(message) {
        if (this.socket && this.socket.readyState === WebSocket.OPEN) {
            this.socket.send(message);
        }
    }

    close() {
        const currentDate = new Date();
        console.log(`主动关闭`, currentDate.toISOString());

        this.stopHeartbeat();
        if (this.reconnectTimer) {
            clearTimeout(this.reconnectTimer);
            this.reconnectTimer = null;
        }
        if (this.socket) {
            this.socket.close();
            this.socket = null;
        }
    }
    Close() {
        this.bexit = true
        this.close()
    }
}



export class WebSocketManager {
    constructor() {
        this.map = new Map();
        // this.ws = new WebSocket(url);
        // this.ws.onopen = this.onOpen;
        // this.ws.onmessage = this.onMessage;
        // this.ws.onerror = this.onError;
        // this.ws.onclose = this.onClose;
    }
    InitWss(name, url) {
        let tmp = this.map.get(name)
        if (tmp == null) {
            let tmpws = new WebSocketService(name, url);
            console.log(name, url, tmp)
            this.map.set(name, tmpws);

        } else if (tmp.socket != null) {
            tmp.sendMessage("ping")
        }

    }
    // 是否以及存在
    GetStatus(name) {
        let tmp = this.map.get(name)
        if (tmp == null) {
            return false
        }
        return true

    }
    Send(name, msg) {
        let tmp = this.map.get(name)
        if (tmp != null) {
        console.log('wss Send',msg);

            tmp.sendMessage(msg)
        }
    }
    Close(name) {
        let tmp = this.map.get(name)
        if (tmp != null) {
            tmp.Close()
            this.map.delete(name)
        }
    }

}
