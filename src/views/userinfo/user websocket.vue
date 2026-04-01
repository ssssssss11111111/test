<template>
  <div id="chat-container" class="chat-container">
    <div class="chat-header">
      <h2>在线聊天室</h2>
      <div class="connection-status">
        <span :class="['status-indicator', statusClass]"></span>
        <span>{{ connectionStatus }}</span>
      </div>
    </div>

    <div class="chat-messages" ref="messagesContainer">
      <div 
        v-for="(message, index) in messages" 
        :key="index" 
        :class="['message', message.type]"
      >
        <div class="message-avatar" :style="{ backgroundColor: getAvatarColor(message.username) }">
          {{ message.username ? message.username.charAt(0).toUpperCase() : 'U' }}
        </div>
        <div class="message-content">
          <div class="message-header">
            <span class="username">{{ message.username || '匿名用户' }}</span>
            <span class="timestamp">{{ formatTime(message.timestamp) }}</span>
          </div>
          <div class="message-text">{{ message.content }}</div>
        </div>
      </div>
    </div>

    <div class="chat-input-area">
      <div class="input-group">
        <input 
          v-model="messageInput" 
          @keyup.enter="sendMessage"
          placeholder="输入消息..."
          class="message-input"
        />
        <button @click="sendMessage" :disabled="!isConnected" class="send-button">
          发送
        </button>
      </div>
      <div class="chat-controls">
        <button @click="toggleEmojiPanel" class="emoji-button">😊</button>
        <button @click="closeConnection" v-if="isConnected" class="disconnect-button">
          断开连接
        </button>
        <button @click="connect" v-else class="connect-button">
          重新连接
        </button>
      </div>
    </div>

    <!-- 表情选择面板 -->
    <div v-show="showEmojiPanel" class="emoji-panel">
      <div 
        v-for="emoji in emojis" 
        :key="emoji" 
        @click="addEmoji(emoji)" 
        class="emoji-item"
      >
        {{ emoji }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick ,computed} from 'vue';

// 响应式数据
const messageInput = ref('');
const messages = ref([]);
const websocket = ref(null);
const isConnected = ref(false);
const showEmojiPanel = ref(false);

// 表情符号列表
const emojis = ref([
  '😀', '😂', '😍', '🥰', '😎', '🤩', '🥳', '😭', '😡', '🤯',
  '🥶', '😱', '🤠', '🥴', '😷', '🤧', '👻', '👾', '🤖', '👋',
  '👍', '👎', '✌️', '🤟', '🤘', '👌', '👈', '👉', '👆', '👇'
]);

// 连接状态
const connectionStatus = ref('未连接');
const statusClass = computed(() => {
  return isConnected.value ? 'connected' : 'disconnected';
});

// 消息对象结构
const createMessage = (content, username = '', type = 'received') => {
  return {
    content,
    username,
    timestamp: new Date(),
    type // 'sent' 或 'received'
  };
};

// 格式化时间
const formatTime = (date) => {
  if (!date) return '';
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

// 获取头像颜色
const getAvatarColor = (username) => {
  const colors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', 
    '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9'
  ];
  
  if (!username) return colors[0];
  
  let hash = 0;
  for (let i = 0; i < username.length; i++) {
    hash = username.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  return colors[Math.abs(hash) % colors.length];
};

// 添加表情到输入框
const addEmoji = (emoji) => {
  messageInput.value += emoji;
  showEmojiPanel.value = false;
};

// 切换表情面板
const toggleEmojiPanel = () => {
  showEmojiPanel.value = !showEmojiPanel.value;
};

// 发送消息
const sendMessage = () => {
  if (!messageInput.value.trim()) return;
  
  if (!websocket.value || websocket.value.readyState !== WebSocket.OPEN) {
    addSystemMessage('WebSocket未连接');
    return;
  }

  const message = {
    msg: messageInput.value,
    type: 'text',
    timestamp: new Date().toISOString()
  };

  try {
    websocket.value.send(JSON.stringify(message));
    
    // 添加发送的消息到聊天记录
    messages.value.push({
      content: messageInput.value,
      username: '我',
      timestamp: new Date(),
      type: 'sent'
    });
    
    messageInput.value = ''; // 清空输入框
    scrollToBottom();
  } catch (error) {
    console.error('发送消息失败:', error);
    addSystemMessage('消息发送失败');
  }
};

// 添加系统消息
const addSystemMessage = (content) => {
  messages.value.push({
    content,
    type: 'system',
    timestamp: new Date()
  });
  scrollToBottom();
};

// 滚动到底部
const scrollToBottom = async () => {
  await nextTick();
  const container = document.querySelector('.chat-messages');
  if (container) {
    container.scrollTop = container.scrollHeight;
  }
};

// 处理接收的消息
const handleReceivedMessage = (event) => {
  try {
    const data = JSON.parse(event.data);
    let content = data.msg || data.content || event.data;
    
    // 如果是系统消息
    if (data.type === 'system') {
      addSystemMessage(content);
      return;
    }
    
    // 添加接收到的消息
    messages.value.push({
      content: content,
      username: data.username || '其他用户',
      timestamp: new Date(),
      type: 'received'
    });
    
    scrollToBottom();
  } catch (error) {
    // 如果不是JSON格式，则直接显示文本
    messages.value.push({
      content: event.data,
      username: '系统',
      timestamp: new Date(),
      type: 'received'
    });
    scrollToBottom();
  }
};

// 初始化WebSocket连接
const connect = () => {
  if ('WebSocket' in window) {
    // 使用您的WebSocket地址
    websocket.value = new WebSocket("ws://localhost:5081/api/websocket/100");

    websocket.value.onopen = () => {
      isConnected.value = true;
      connectionStatus.value = '已连接';
      addSystemMessage('连接服务器成功！');
      
      // 发送用户加入消息
      websocket.value.send(JSON.stringify({
        type: 'join',
        username: '当前用户',
        timestamp: new Date().toISOString()
      }));
    };

    websocket.value.onmessage = (event) => {
      handleReceivedMessage(event);
    };

    websocket.value.onerror = (error) => {
      console.error('WebSocket错误:', error);
      isConnected.value = false;
      connectionStatus.value = '连接错误';
      addSystemMessage('连接发生错误');
    };

    websocket.value.onclose = (event) => {
      isConnected.value = false;
      connectionStatus.value = '已断开连接';
      addSystemMessage(`连接已关闭 ${event.code}: ${event.reason}`);
    };
  } else {
    alert('当前浏览器不支持WebSocket');
  }
};

// 关闭连接
const closeConnection = () => {
  if (websocket.value) {
    websocket.value.close();
    websocket.value = null;
    isConnected.value = false;
    connectionStatus.value = '已断开连接';
    addSystemMessage('连接已断开');
  }
};

// 组件挂载时初始化WebSocket
onMounted(() => {
  connect();
  
  // 添加初始欢迎消息
  messages.value.push(createMessage('欢迎来到聊天室！', '系统', 'system'));
  scrollToBottom();
});

// 监听窗口关闭事件
const handleBeforeUnload = () => {
  closeConnection();
};

window.addEventListener('beforeunload', handleBeforeUnload);

// 组件卸载时清理
onUnmounted(() => {
  closeConnection();
  window.removeEventListener('beforeunload', handleBeforeUnload);
});
</script>

<style scoped>
.chat-container {
  width: 100%;
  max-width: 800px;
  height: 90vh;
  display: flex;
  flex-direction: column;
  margin: 0 auto;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  background: white;
}

.chat-header {
  padding: 15px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.connection-status {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
}

.status-indicator {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  display: inline-block;
}

.status-indicator.connected {
  background-color: #4CAF50;
}

.status-indicator.disconnected {
  background-color: #f44336;
}

.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  background: #f9f9f9;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.message {
  display: flex;
  gap: 10px;
  max-width: 80%;
  animation: fadeIn 0.3s ease-in;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.message.sent {
  align-self: flex-end;
  flex-direction: row-reverse;
}

.message.system {
  align-self: center;
  max-width: 100%;
  text-align: center;
  font-style: italic;
  color: #666;
}

.message-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  flex-shrink: 0;
  font-size: 14px;
}

.message-content {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.message-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.username {
  font-weight: bold;
  color: #333;
  font-size: 14px;
}

.timestamp {
  color: #999;
  font-size: 12px;
}

.message-text {
  padding: 10px 15px;
  border-radius: 18px;
  word-wrap: break-word;
  line-height: 1.4;
}

.message.sent .message-text {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-bottom-right-radius: 5px;
}

.message.received .message-text {
  background: white;
  color: #333;
  border: 1px solid #e0e0e0;
  border-bottom-left-radius: 5px;
}

.message.system .message-text {
  background: transparent;
  padding: 0;
  border: none;
}

.chat-input-area {
  padding: 15px;
  border-top: 1px solid #e0e0e0;
  background: white;
}

.input-group {
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
}

.message-input {
  flex: 1;
  padding: 12px 15px;
  border: 1px solid #ddd;
  border-radius: 24px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.3s;
}

.message-input:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.2);
}

.send-button {
  padding: 12px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 24px;
  cursor: pointer;
  font-weight: bold;
  transition: transform 0.2s;
}

.send-button:hover:not(:disabled) {
  transform: translateY(-2px);
}

.send-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.chat-controls {
  display: flex;
  justify-content: space-between;
  gap: 10px;
}

.chat-controls button {
  padding: 8px 15px;
  border: 1px solid #ddd;
  border-radius: 20px;
  cursor: pointer;
  background: white;
  transition: all 0.3s;
}

.chat-controls button:hover {
  background: #f5f5f5;
}

.disconnect-button {
  background: #ffebee !important;
  color: #c62828 !important;
  border-color: #ffcdd2 !important;
}

.connect-button {
  background: #e8f5e9 !important;
  color: #2e7d32 !important;
  border-color: #c8e6c9 !important;
}

.emoji-panel {
  position: absolute;
  bottom: 100px;
  left: 50%;
  transform: translateX(-50%);
  width: 300px;
  height: 200px;
  background: white;
  border: 1px solid #ddd;
  border-radius: 10px;
  padding: 15px;
  display: grid;
  grid-template-columns: repeat(10, 1fr);
  gap: 5px;
  overflow-y: auto;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  z-index: 1000;
}

.emoji-item {
  font-size: 20px;
  text-align: center;
  padding: 5px;
  cursor: pointer;
  border-radius: 5px;
  transition: background 0.2s;
}

.emoji-item:hover {
  background: #f5f5f5;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .chat-container {
    height: 100vh;
    border-radius: 0;
    max-width: 100%;
  }
  
  .message {
    max-width: 90%;
  }
}
</style>