<template>
  <div class="chat-container">
    <div class="chat-section zhangsan">
      <h3>张三</h3>
      
      <div class="messages-container">
        <div 
          v-for="(msg, index) in zhangsanMessages" 
          :key="index" 
          :class="['message', msg.sender === '张三' ? 'sent' : 'received']"
        >
          <span class="sender">{{ msg.sender }}:</span>
          <span class="content">{{ msg.content }}</span>
          <span class="time">{{ formatTime(msg.timestamp) }}</span>
        </div>
      </div>
     
      <div class="input-area">
        <input v-model="zhangsanInput" placeholder="张三输入消息..." @keyup.enter="sendZhangsanMessage"/>
        <button @click="sendZhangsanMessage">发送</button>
      </div>
    </div>
    
    <div class="chat-section lisi">
      <h3>李四</h3>
      
      <div class="messages-container">
        <div 
          v-for="(msg, index) in lisiMessages" 
          :key="index" 
          :class="['message', msg.sender === '李四' ? 'sent' : 'received']"
        >
          <span class="sender">{{ msg.sender }}:</span>
          <span class="content">{{ msg.content }}</span>
          <span class="time">{{ formatTime(msg.timestamp) }}</span>
        </div>
      </div>
     
      <div class="input-area">
        <input v-model="lisiInput" placeholder="李四输入消息..." @keyup.enter="sendLisiMessage"/>
        <button @click="sendLisiMessage">发送</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted,reactive, onUnmounted, nextTick } from 'vue';
import { useFormStore } from '@/store/index'
let form=reactive({
username:"",
status:0
})
const formStore = useFormStore()
// 张三的WebSocket连接
const zhangsanSocket = ref(null);
// 李四的WebSocket连接
const lisiSocket = ref(null);

// 张三的消息列表和输入框
const zhangsanMessages = ref([]);
const zhangsanInput = ref('');

// 李四的消息列表和输入框
const lisiMessages = ref([]);
const lisiInput = ref('');

// 页面加载时连接
onMounted(() => {
  connectZhangsan();
  connectLisi();
  formStore.getInfo();
  form.username=formStore.getInfo().username
  form.status=formStore.getInfo().status
 
});

 
// 页面卸载时断开连接
onUnmounted(() => {
  if (zhangsanSocket.value) {
    zhangsanSocket.value.close();
  }
  if (lisiSocket.value) {
    lisiSocket.value.close();
  }
});

// 张三连接WebSocket
function connectZhangsan(){
  zhangsanSocket.value = new WebSocket('ws://127.0.0.1:5081/websocket/张三');
  
  zhangsanSocket.value.onopen = function (event) {
    console.log("张三WebSocket连接已建立", event);
  };
  
  zhangsanSocket.value.onmessage = function (event) {
    console.log("张三收到消息", event.data);
    try {
      const receivedMessage = JSON.parse(event.data);
      zhangsanMessages.value.push(receivedMessage);
      nextTick(() => {
        scrollToBottom('zhangsan');
      });
    } catch (e) {
      console.error("张三解析消息失败:", e);
    }
  };
  
  zhangsanSocket.value.onerror = function (event) {
    console.log("张三WebSocket错误", event);
  };
  
  zhangsanSocket.value.onclose = function (event) {
    console.log("张三WebSocket连接已关闭", event);
  };
}

// 李四连接WebSocket
function connectLisi(){
  lisiSocket.value = new WebSocket('ws://127.0.0.1:5081/websocket/李四');
  
  lisiSocket.value.onopen = function (event) {
    console.log("李四WebSocket连接已建立", event);
  };
  
  lisiSocket.value.onmessage = function (event) {
    console.log("李四收到消息", event.data);
    try {
      const receivedMessage = JSON.parse(event.data);
      lisiMessages.value.push(receivedMessage);
      nextTick(() => {
        scrollToBottom('lisi');
      });
    } catch (e) {
      console.error("李四解析消息失败:", e);
    }
  };
  
  lisiSocket.value.onerror = function (event) {
    console.log("李四WebSocket错误", event);
  };
  
  lisiSocket.value.onclose = function (event) {
    console.log("李四WebSocket连接已关闭", event);
  };
}

// 张三发送消息
function sendZhangsanMessage() {
  if (!zhangsanInput.value.trim()) return;
  
  const messageData = {
    type: "private",
    sender: "张三",
    receiver: "李四",
    content: zhangsanInput.value,
    timestamp: new Date().toISOString()
  };
  
  if (zhangsanSocket.value && zhangsanSocket.value.readyState === WebSocket.OPEN) {
    zhangsanSocket.value.send(JSON.stringify(messageData));
    // 添加自己发送的消息到消息列表
    zhangsanMessages.value.push({ ...messageData });
    zhangsanInput.value = '';
    nextTick(() => {
      scrollToBottom('zhangsan');
    });
  } else {
    console.log('张三WebSocket连接未打开');
  }
}

// 李四发送消息
function sendLisiMessage() {
  if (!lisiInput.value.trim()) return;
  
  const messageData = {
    type: "private",
    sender: "李四",
    receiver: "张三",
    content: lisiInput.value,
    timestamp: new Date().toISOString()
  };
  
  if (lisiSocket.value && lisiSocket.value.readyState === WebSocket.OPEN) {
    lisiSocket.value.send(JSON.stringify(messageData));
    // 添加自己发送的消息到消息列表
    lisiMessages.value.push({ ...messageData });
    lisiInput.value = '';
    nextTick(() => {
      scrollToBottom('lisi');
    });
  } else {
    console.log('李四WebSocket连接未打开');
  }
}

// 格式化时间
const formatTime = (timestamp) => {
  return new Date(timestamp).toLocaleTimeString();
};

// 滚动到底部
function scrollToBottom(chatType) {
  const container = document.querySelector(`.${chatType} .messages-container`);
  if (container) {
    container.scrollTop = container.scrollHeight;
  }
}
</script>

<style scoped>
.chat-container {
  display: flex;
  gap: 20px;
  max-width: 1200px;
  margin: 20px auto;
  padding: 20px;
}

.chat-section {
  flex: 1;
  border: 1px solid #ccc;
  padding: 20px;
  border-radius: 8px;
  height: 500px;
  display: flex;
  flex-direction: column;
}

.zhangsan {
  background-color: #f0f8ff; /* 浅蓝色背景 */
}

.lisi {
  background-color: #fff8f0; /* 浅橙色背景 */
}

.messages-container {
  flex: 1;
  overflow-y: auto;
  margin-bottom: 15px;
  padding: 10px;
  background-color: white;
  border-radius: 4px;
  box-shadow: inset 0 0 5px rgba(0,0,0,0.1);
}

.message {
  margin: 8px 0;
  padding: 8px;
  border-radius: 4px;
  word-wrap: break-word;
}

.message.sent {
  background-color: #d1ecf1;
  text-align: right;
}

.message.received {
  background-color: #f1f1f1;
}

.sender {
  font-weight: bold;
  color: #555;
  margin-right: 8px;
}

.time {
  font-size: 0.7em;
  color: #888;
  float: right;
}

.input-area {
  display: flex;
  gap: 10px;
}

.input-area input {
  flex: 1;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.input-area button {
  padding: 8px 16px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.input-area button:hover {
  background-color: #0056b3;
}
</style>