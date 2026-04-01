<template>
    <div class="chat-app">
      <div class="chat-container">
        <h1>WebSocket私信聊天 - 界面1</h1>
        
        <div class="user-info">
          <div>我的ID: <span id="myUserId1">{{ chatInstances[0].myUserId }}</span></div>
          <div>连接状态: <span id="status1" :class="getStatusClass(0)">{{ chatInstances[0].connectionStatus }}</span></div>
          <div>在线人数: <span id="onlineCount1">{{ chatInstances[0].onlineCount }}</span></div>
        </div>
  
        <div class="main-content">
          <!-- 在线好友列表 -->
          <div class="friends-panel">
            <h3>在线好友</h3>
            <ul class="friends-list">
              <li 
                v-for="user in chatInstances[0].onlineUsers" 
                :key="user.id"
                :class="['friend-item', {'active': chatInstances[0].selectedFriendId === user.id}]"
                @click="selectFriend(0, user.id)"
              >
                <span class="friend-status" :class="{online: isUserOnline(0, user.id)}"></span>
                {{ user.name }}
                <span v-if="user.id === chatInstances[0].myUserId">(我)</span>
              </li>
            </ul>
          </div>
  
          <!-- 聊天区域 -->
          <div class="chat-area">
            <div class="conversation-header" v-if="chatInstances[0].selectedFriendId">
              <h3>与 {{ getDisplayName(0, chatInstances[0].selectedFriendId) }} 的对话</h3>
            </div>
            
            <div id="messages1" class="messages-container" ref="messagesRef1">
              <div 
                v-for="(msg, index) in getCurrentConversationMessages(0)" 
                :key="index" 
                :class="['message', msg.sender]"
              >
                <div class="message-header">
                  <strong>{{ getDisplayName(0, msg.sender) }}:</strong>
                  <span class="timestamp">{{ formatTime(msg.timestamp) }}</span>
                </div>
                <div class="message-content">
                  {{ msg.content }}
                </div>
              </div>
            </div>
  
            <div class="input-container">
              <input 
                type="text" 
                id="messageInput1" 
                v-model="chatInstances[0].messageInput" 
                placeholder="输入消息..." 
                @keyup.enter="sendMessage(0)"
              />
              <button @click="sendMessage(0)" :disabled="!chatInstances[0].isConnected || !chatInstances[0].selectedFriendId">发送</button>
            </div>
          </div>
        </div>
      </div>
  
      <div class="chat-container">
        <h1>WebSocket私信聊天 - 界面2</h1>
        
        <div class="user-info">
          <div>我的ID: <span id="myUserId2">{{ chatInstances[1].myUserId }}</span></div>
          <div>连接状态: <span id="status2" :class="getStatusClass(1)">{{ chatInstances[1].connectionStatus }}</span></div>
          <div>在线人数: <span id="onlineCount2">{{ chatInstances[1].onlineCount }}</span></div>
        </div>
  
        <div class="main-content">
          <!-- 在线好友列表 -->
          <div class="friends-panel">
            <h3>在线好友</h3>
            <ul class="friends-list">
              <li 
                v-for="user in chatInstances[1].onlineUsers" 
                :key="user.id"
                :class="['friend-item', {'active': chatInstances[1].selectedFriendId === user.id}]"
                @click="selectFriend(1, user.id)"
              >
                <span class="friend-status" :class="{online: isUserOnline(1, user.id)}"></span>
                {{ user.name }}
                <span v-if="user.id === chatInstances[1].myUserId">(我)</span>
              </li>
            </ul>
          </div>
  
          <!-- 聊天区域 -->
          <div class="chat-area">
            <div class="conversation-header" v-if="chatInstances[1].selectedFriendId">
              <h3>与 {{ getDisplayName(1, chatInstances[1].selectedFriendId) }} 的对话</h3>
            </div>
            
            <div id="messages2" class="messages-container" ref="messagesRef2">
              <div 
                v-for="(msg, index) in getCurrentConversationMessages(1)" 
                :key="index" 
                :class="['message', msg.sender]"
              >
                <div class="message-header">
                  <strong>{{ getDisplayName(1, msg.sender) }}:</strong>
                  <span class="timestamp">{{ formatTime(msg.timestamp) }}</span>
                </div>
                <div class="message-content">
                  {{ msg.content }}
                </div>
              </div>
            </div>
  
            <div class="input-container">
              <input 
                type="text" 
                id="messageInput2" 
                v-model="chatInstances[1].messageInput" 
                placeholder="输入消息..." 
                @keyup.enter="sendMessage(1)"
              />
              <button @click="sendMessage(1)" :disabled="!chatInstances[1].isConnected || !chatInstances[1].selectedFriendId">发送</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted, onUnmounted, nextTick, computed, watch } from 'vue';
  
  // 定义聊天实例数据结构
  const createChatInstance = () => ({
    socket: null,
    myUserId: '',
    messageInput: '',
    messages: {}, // 存储每个用户的对话记录
    connectionStatus: '未连接',
    isConnected: false,
    onlineUsers: [],
    onlineCount: 0,
    selectedFriendId: null
  });
  
  // 创建两个聊天实例
  const chatInstances = ref([
    createChatInstance(),
    createChatInstance()
  ]);
  
  // DOM 引用
  const messagesRef1 = ref(null);
  const messagesRef2 = ref(null);
  
  // 生成唯一用户ID（基于时间戳+随机数）
  const generateUserId = (instanceIndex) => {
    const timestamp = Date.now();
    const randomNum = Math.floor(Math.random() * 10000) + instanceIndex * 10000; // 确保不同实例有不同的随机数
    return `user_${timestamp}_${randomNum}`;
  };
  
  // 从localStorage获取或生成新ID
  const getOrCreateUserId = (instanceIndex) => {
    const storageKey = `myUserId_${instanceIndex}`;
    let storedId = localStorage.getItem(storageKey);
    if (!storedId) {
      storedId = generateUserId(instanceIndex);
      localStorage.setItem(storageKey, storedId);
    }
    return storedId;
  };
  
  // 计算连接状态样式类
  const getStatusClass = (instanceIndex) => {
    const status = chatInstances.value[instanceIndex].connectionStatus;
    switch (status) {
      case '已连接':
        return 'connected';
      case '连接错误':
        return 'error';
      default:
        return 'disconnected';
    }
  };
  
  // 检查用户是否在线
  const isUserOnline = (instanceIndex, userId) => {
    return chatInstances.value[instanceIndex].onlineUsers.some(user => user.id === userId);
  };
  
  // 获取显示名称
  const getDisplayName = (instanceIndex, userId) => {
    const user = chatInstances.value[instanceIndex].onlineUsers.find(u => u.id === userId);
    return user ? user.name : userId;
  };
  
  // 格式化时间
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString();
  };
  
  // 获取当前对话的消息
  const getCurrentConversationMessages = (instanceIndex) => {
    const instance = chatInstances.value[instanceIndex];
    if (!instance.selectedFriendId) return [];
    
    const conversationKey = [instance.myUserId, instance.selectedFriendId].sort().join('_');
    return instance.messages[conversationKey] || [];
  };
  
  // 初始化对话记录
  const initConversation = (instanceIndex, userId1, userId2) => {
    const instance = chatInstances.value[instanceIndex];
    const conversationKey = [userId1, userId2].sort().join('_');
    if (!instance.messages[conversationKey]) {
      instance.messages[conversationKey] = [];
    }
  };
  
  // 添加消息到特定对话
  const addMessageToConversation = (instanceIndex, from, to, messageData) => {
    const instance = chatInstances.value[instanceIndex];
    const conversationKey = [from, to].sort().join('_');
    if (!instance.messages[conversationKey]) {
      instance.messages[conversationKey] = [];
    }
    instance.messages[conversationKey].push(messageData);
  };
  
  // 选择好友
  const selectFriend = (instanceIndex, userId) => {
    const instance = chatInstances.value[instanceIndex];
    if (userId !== instance.myUserId) {
      instance.selectedFriendId = userId;
      // 初始化与该用户的对话记录
      initConversation(instanceIndex, instance.myUserId, userId);
    }
  };
  
  // 显示消息
  const displayMessage = (instanceIndex, content, sender, timestamp = Date.now(), to = null) => {
    const messageData = {
      content: content,
      sender: sender,
      timestamp: timestamp,
      to: to // 添加接收者信息
    };
    
    const instance = chatInstances.value[instanceIndex];
    
    // 将消息添加到相应的对话记录中
    if (to) {
      addMessageToConversation(instanceIndex, sender, to, messageData);
    } else {
      // 如果没有指定接收者，可能是系统消息，显示在默认位置
      const conversationKey = [instance.myUserId, instance.selectedFriendId].sort().join('_');
      if (!instance.messages[conversationKey]) {
        instance.messages[conversationKey] = [];
      }
      instance.messages[conversationKey].push(messageData);
    }
    
    // 自动滚动到底部
    scrollToBottom(instanceIndex);
  };
  
  // 滚动到底部
  const scrollToBottom = async (instanceIndex) => {
    await nextTick();
    const container = instanceIndex === 0 ? messagesRef1.value : messagesRef2.value;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  };
  
  // 连接WebSocket
  const connect = (instanceIndex) => {
    if ('WebSocket' in window) {
      const instance = chatInstances.value[instanceIndex];
      instance.myUserId = getOrCreateUserId(instanceIndex); // 使用持久化的ID
      
      // 连接到WebSocket服务器
      instance.socket = new WebSocket(`ws://127.0.0.1:5081/websocket/${instance.myUserId}`);
      
      instance.socket.onopen = function() {
        console.log(`连接成功 - 实例 ${instanceIndex + 1}`);
        instance.isConnected = true;
        instance.connectionStatus = "已连接";
      };
      
      instance.socket.onmessage = function(event) {
        try {
          const data = JSON.parse(event.data);
          
          // 处理不同类型的消息
          if (data.type === 'connect') {
            // 连接成功消息
            instance.connectionStatus = "已连接";
            instance.onlineCount = data.onlineCount || 0;
            updateOnlineUsers(instanceIndex, data.onlineUsers || []);
            
            // 显示系统通知
            displayMessage(instanceIndex, data.message, 'system', Date.now());
          } 
          else if (data.type === 'disconnect') {
            // 用户断开连接
            instance.onlineCount = data.onlineCount || 0;
            updateOnlineUsers(instanceIndex, data.onlineUsers || []);
            
            // 显示系统通知
            displayMessage(instanceIndex, `${data.userId} 已离开`, 'system', Date.now());
          }
          else if (data.type === 'onlineUsers') {
            // 更新在线用户列表
            instance.onlineCount = data.onlineCount || 0;
            updateOnlineUsers(instanceIndex, data.onlineUsers || []);
          }
          else if (data.type === 'privateMessage') {
            // 私聊消息
            displayMessage(instanceIndex, data.content, data.from, data.timestamp, data.to);
            
            // 如果这是发给我的消息，且我没有选择该好友，则自动初始化对话
            if (data.to === instance.myUserId && instance.selectedFriendId !== data.from) {
              initConversation(instanceIndex, instance.myUserId, data.from);
            }
          }
          else if (data.type === 'broadcast') {
            // 广播消息
            displayMessage(instanceIndex, data.content, data.from, data.timestamp);
          }
          else {
            // 默认消息格式
            displayMessage(instanceIndex, data.message || data.content, 'server', data.timestamp || Date.now());
          }
        } catch (e) {
          console.error("解析消息失败:", e);
          displayMessage(instanceIndex, event.data, 'server', Date.now());
        }
      };
      
      instance.socket.onclose = function() {
        console.log(`连接关闭 - 实例 ${instanceIndex + 1}`);
        instance.isConnected = false;
        instance.connectionStatus = "未连接";
      };
      
      instance.socket.onerror = function() {
        console.log(`连接错误 - 实例 ${instanceIndex + 1}`);
        instance.isConnected = false;
        instance.connectionStatus = "连接错误";
      };
    } else {
      alert('当前浏览器不支持WebSocket');
    }
  };
  
  // 更新在线用户列表
  const updateOnlineUsers = (instanceIndex, users) => {
    const instance = chatInstances.value[instanceIndex];
    instance.onlineUsers = users.map(user => {
      // 如果是字符串，则转换为对象格式
      if (typeof user === 'string') {
        return {
          id: user,
          name: user === instance.myUserId ? '我' : user
        };
      }
      // 如果已经是对象格式
      return {
        id: user.id || user,
        name: user.name || user.id || user
      };
    });
  };
  
  // 发送消息
  const sendMessage = (instanceIndex) => {
    const instance = chatInstances.value[instanceIndex];
    const message = instance.messageInput.trim();
    
    if (!message) return;
    if (!instance.selectedFriendId) {
      alert('请选择一个好友进行私聊');
      return;
    }
    
    if (instance.socket && instance.socket.readyState === WebSocket.OPEN) {
      // 构造私聊消息格式
      const msgObj = {
        type: 'privateMessage',
        to: instance.selectedFriendId,
        from: instance.myUserId,
        content: message,
        timestamp: Date.now()
      };
      
      instance.socket.send(JSON.stringify(msgObj));
      
      // 在本地显示自己发送的消息
      displayMessage(instanceIndex, message, instance.myUserId, Date.now(), instance.selectedFriendId);
      instance.messageInput = '';
    } else {
      alert('连接未建立，无法发送消息');
    }
  };
  
  // 页面加载时连接两个实例
  onMounted(() => {
    connect(0);
    connect(1);
  });
  
  // 组件卸载时关闭连接
  onUnmounted(() => {
    for (let i = 0; i < chatInstances.value.length; i++) {
      if (chatInstances.value[i].socket) {
        chatInstances.value[i].socket.close();
      }
    }
  });
  </script>
  
  <style scoped>
  .chat-app {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  
  .chat-container {
    max-width: 1000px;
    margin: 0 auto;
    padding: 20px;
    font-family: Arial, sans-serif;
    border: 1px solid #ccc;
    border-radius: 5px;
  }
  
  .user-info {
    margin-bottom: 20px;
  }
  
  .user-info div {
    margin-bottom: 10px;
  }
  
  #status1, #status2 {
    padding: 5px;
    margin-bottom: 10px;
    border-radius: 4px;
  }
  
  .connected {
    background-color: #e8f5e9;
    color: #2e7d32;
  }
  
  .error {
    background-color: #ffebee;
    color: #c62828;
  }
  
  .disconnected {
    background-color: #fff3e0;
    color: #ef6c00;
  }
  
  .main-content {
    display: flex;
    gap: 20px;
  }
  
  .friends-panel {
    width: 250px;
    border: 1px solid #ccc;
    border-radius: 5px;
    padding: 15px;
    background-color: #f9f9f9;
  }
  
  .friends-panel h3 {
    margin-top: 0;
    margin-bottom: 15px;
    color: #333;
  }
  
  .friends-list {
    list-style: none;
    padding: 0;
    margin: 0;
    max-height: 400px;
    overflow-y: auto;
  }
  
  .friend-item {
    padding: 10px;
    margin: 5px 0;
    background-color: #fff;
    border: 1px solid #ddd;
    border-radius: 4px;
    cursor: pointer;
    transition: background-color 0.2s;
  }
  
  .friend-item:hover {
    background-color: #eef7ff;
  }
  
  .friend-item.active {
    background-color: #2196f3;
    color: white;
  }
  
  .friend-status {
    display: inline-block;
    width: 8px;
    height: 8px;
    background-color: #ccc;
    border-radius: 50%;
    margin-right: 8px;
  }
  
  .friend-status.online {
    background-color: #4caf50;
  }
  
  .chat-area {
    flex: 1;
    display: flex;
    flex-direction: column;
  }
  
  .conversation-header {
    border-bottom: 1px solid #ccc;
    padding-bottom: 10px;
    margin-bottom: 10px;
  }
  
  .messages-container {
    height: 400px;
    border: 1px solid #ccc;
    overflow-y: scroll;
    padding: 10px;
    margin-bottom: 10px;
    background-color: #fafafa;
  }
  
  .message {
    margin: 10px 0;
    padding: 10px;
    border-radius: 8px;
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
  
  .system {
    background-color: #fff3e0;
    text-align: center;
    font-style: italic;
    margin: 5px 20%;
  }
  
  .message-header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 5px;
    font-size: 0.9em;
  }
  
  .timestamp {
    color: #777;
    font-size: 0.8em;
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
  
  button:hover:not(:disabled) {
    background-color: #1976d2;
  }
  
  button:disabled {
    background-color: #bdbdbd;
    cursor: not-allowed;
  }
  </style>