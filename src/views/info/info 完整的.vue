<template>
  <div class="chat-container">
    <h1>WebSocket聊天</h1>
    <div class="user-info">
      <div>用户ID: <span id="userId">{{ userId }}</span></div>
      <div>连接状态: <span id="status" :class="statusClass">{{ connectionStatus }}</span></div>
    </div>
    
    <div id="messages" class="messages-container" ref="messagesRef">
      <div 
        v-for="(msg, index) in messages" 
        :key="index" 
        :class="['message', msg.sender]"
      >
        <strong>{{ msg.sender === 'client' ? '我' : '服务器' }}:</strong> 
        {{ msg.content }}
      </div>
    </div>
    
    <div class="input-container">
      <input 
        type="text" 
        id="messageInput" 
        v-model="messageInput" 
        placeholder="输入消息..." 
        style="width: 300px;"
        @keyup.enter="sendMessage"
      />
      <button @click="sendMessage" :disabled="!isConnected">发送</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick, computed } from 'vue';

// 响应式数据
const socket = ref(null);
const userId = ref('');
const messageInput = ref('');
const messages = ref([]);
const connectionStatus = ref('未连接');
const isConnected = ref(false);

// DOM 引用
const messagesRef = ref(null);

// 生成随机用户ID
const generateUserId = () => {
  return "user_" + Math.floor(Math.random() * 1000);
};

// 计算连接状态样式类
const statusClass = computed(() => {
  switch (connectionStatus.value) {
    case '已连接':
      return 'connected';
    case '连接错误':
      return 'error';
    default:
      return 'disconnected';
  }
});

// 获取消息类型
const getMessageType = (message) => {
  if (message.includes('价格') || message.includes('库存') || message.includes('物流')) {
    return 'query';
  } else if (message.includes('订单') || message.includes('下单') || message.includes('取消')) {
    return 'order';
  } else if (message.includes('帮助') || message.includes('客服')) {
    return 'system';
  } else {
    return 'chat';
  }
};

// 显示消息
const displayMessage = (content, sender) => {
  messages.value.push({
    content: content,
    sender: sender,
    timestamp: new Date()
  });
  
  // 自动滚动到底部
  scrollToBottom();
};

// 滚动到底部
const scrollToBottom = async () => {
  await nextTick();
  const container = messagesRef.value;
  if (container) {
    container.scrollTop = container.scrollHeight;
  }
};

// 连接WebSocket
const connect = () => {
  if ('WebSocket' in window) {
    userId.value = generateUserId();
    socket.value = new WebSocket(`ws://127.0.0.1:5081/websocket/${userId.value}`);
    
    socket.value.onopen = function() {
      console.log("连接成功");
      isConnected.value = true;
      connectionStatus.value = "已连接";
    };
    
    socket.value.onmessage = function(event) {
      try {
        const data = JSON.parse(event.data);
        displayMessage(data.message || data.content, 'server');
      } catch (e) {
        console.error("解析消息失败:", e);
        displayMessage(event.data, 'server');
      }
    };
    
    socket.value.onclose = function() {
      console.log("连接关闭");
      isConnected.value = false;
      connectionStatus.value = "未连接";
    };
    
    socket.value.onerror = function() {
      console.log("连接错误");
      isConnected.value = false;
      connectionStatus.value = "连接错误";
    };
  } else {
    alert('当前浏览器不支持WebSocket');
  }
};

// 发送消息
const sendMessage = () => {
  const message = messageInput.value.trim();
  
  if (message && socket.value && socket.value.readyState === WebSocket.OPEN) {
    // 构造消息格式
    const msgObj = {
      type: getMessageType(message),
      content: message,
      timestamp: new Date().getTime(),
      userId: userId.value
    };
    
    socket.value.send(JSON.stringify(msgObj));
    displayMessage(message, 'client');
    messageInput.value = '';
  }
};

// 页面加载时连接
onMounted(() => {
  connect();
});

// 组件卸载时关闭连接
onUnmounted(() => {
  if (socket.value) {
    socket.value.close();
  }
});
</script>

<style scoped>
.chat-container {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

.user-info {
  margin-bottom: 20px;
}

.user-info div {
  margin-bottom: 10px;
}

#status {
  padding: 5px;
  margin-bottom: 10px;
  border-radius: 4px;
}

#status.connected {
  background-color: #e8f5e9;
  color: #2e7d32;
}

#status.error {
  background-color: #ffebee;
  color: #c62828;
}

#status.disconnected {
  background-color: #fff3e0;
  color: #ef6c00;
}

.messages-container {
  height: 300px;
  border: 1px solid #ccc;
  overflow-y: scroll;
  padding: 10px;
  margin-bottom: 10px;
  background-color: #fafafa;
}

.message {
  margin: 5px 0;
  padding: 8px;
  border-radius: 5px;
  word-wrap: break-word;
}

.client {
  background-color: #e3f2fd;
  text-align: right;
  margin-left: 20%;
  margin-right: 5px;
}

.server {
  background-color: #f5f5f5;
  text-align: left;
  margin-right: 20%;
  margin-left: 5px;
}

.input-container {
  display: flex;
  gap: 10px;
  align-items: center;
}

input[type="text"] {
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  flex-grow: 1;
}

input[type="text"]:focus {
  outline: none;
  border-color: #2196f3;
  box-shadow: 0 0 5px rgba(33, 150, 243, 0.3);
}

button {
  padding: 8px 16px;
  background-color: #2196f3;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background-color: #1976d2;
}

button:disabled {
  background-color: #bdbdbd;
  cursor: not-allowed;
}
</style>