<template>
  <div class="all">
    <el-aside width="200px">
      <div class="menu-container">
        <el-menu :default-active="activeUser.toString()" mode="vertical">
          <!-- 群聊入口 -->
          <el-menu-item index="group-chat" class="menu-item" @click="selectGroupChat">
            <div class="menu-item-content">
              <el-badge :value="groupUnreadCount" class="item" :hidden="groupUnreadCount === 0">
                <span>群聊</span>
              </el-badge>
            </div>
          </el-menu-item>
          
          <!-- 私聊用户列表 -->
          <template v-for="(user, index) in tableData" :key="index" :index="index.toString()">
            <el-menu-item :index="index.toString()" class="menu-item" @click="selectUser(index)">
              <div class="menu-item-content">
                <el-badge :value="unreadCounts[user.username] || 0" class="item" :hidden="unreadCounts[user.username] === 0">
                  <span>{{ user.username }}</span>
                </el-badge>
              </div>
            </el-menu-item>
          </template>
        </el-menu>
      </div>
      
      <div class="online-count">
        在线人数：<span class="count">{{ onlineCount }}</span>
      </div>
    </el-aside>

    <el-main>
      <div class="chat-header">
        <span>{{ chatTitle }}</span>
        <span v-if="isGroupChat" class="online-status">
          {{ onlineUsers.length }}人在线
        </span>
        <span v-else-if="onlineUsers.includes(currentChatUser.username)" class="online-status">在线</span>
      </div>

      <div class="chat-container" ref="messageContainer">
        <div v-for="(msg, index) in chatMessages" :key="index" 
             :class="['message', msg.sender === form.username ? 'my-message' : 'other-message']">
          <div class="message-sender">{{ msg.sender }}</div>
          <div class="message-content">{{ msg.content }}</div>
          <div class="message-time">{{ msg.timestamp }}</div>
        </div>
      </div>
      
      <div class="input-area">
        <el-input type="textarea" :rows="4" style="width: 100%;" v-model="newMessage" 
                  placeholder="在这里输入内容..." resize="none">
        </el-input>
        <el-button type="primary" @click="sendMessage()">发送</el-button>
      </div>
    </el-main>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive, onUnmounted, nextTick, computed } from 'vue';
import { useFormStore } from '@/store/index'
import { admincheckall } from '@/api/home'

let form = reactive({
  username: "",
  status: 0
})

let tableData = ref([])
const newMessage = ref('')
const formStore = useFormStore()
const activeUser = ref('0')
const selectedUserIndex = ref(0)
const zhangsanSocket = ref(null)
const messageContainer = ref(null)

const chatMessages = ref([])
const unreadCounts = ref({})
const onlineUsers = ref([])
const onlineCount = ref(0)

// 群聊相关
const isGroupChat = ref(false)
const groupUnreadCount = ref(0)

const currentChatUser = computed(() => {
  return tableData.value[selectedUserIndex.value] || { username: '未选择用户' }
})

const chatTitle = computed(() => {
  if (isGroupChat.value) {
    return '群聊'
  }
  return currentChatUser.value.username
})

onMounted(() => {
  formStore.getInfo()
  const storedUserInfo = localStorage.getItem('userInfo')
  if (storedUserInfo) {
    const userInfo = JSON.parse(storedUserInfo)
    form.username = userInfo.username
    form.status = userInfo.status
  }
  
  connectZhangsan()
  Login()
})

onUnmounted(() => {
  if (zhangsanSocket.value) {
    zhangsanSocket.value.close()
  }
})

function Login() {
  admincheckall().then((res) => {
    let data = res.data.data
    tableData.value = data
  })
}

function connectZhangsan() {
  zhangsanSocket.value = new WebSocket(`ws://127.0.0.1:5081/websocket/${form.username}`)

  zhangsanSocket.value.onopen = function (event) {
    console.log('WebSocket 连接成功')
  }

  zhangsanSocket.value.onmessage = function (event) {
    console.log("data",event)
    try {
      const messageData = JSON.parse(event.data)
      handleMessage(messageData)
    } catch (error) {
      console.error('解析消息失败:', error)
    }
  }

  zhangsanSocket.value.onerror = function (event) {
    console.error('WebSocket 错误:', event)
  }

  zhangsanSocket.value.onclose = function (event) {
    console.log('WebSocket 连接关闭')
  }
}

function handleMessage(data) {
  if (data.type === 'connect') {
    onlineUsers.value = data.onlineUsers || []
    onlineCount.value = data.onlineCount || 0
    
  } else if (data.type === 'private') {
    const sender = data.from
    const content = data.content
    
    updateUnreadCount(sender)
    
    if (!isGroupChat.value && currentChatUser.value.username === sender) {
      addMessage({
        sender: sender,
        content: content,
        timestamp: new Date().toLocaleTimeString()
      })
    }
    
  } else if (data.type === 'group') {
    const sender = data.from
    const content = data.content
    const timestamp = data.timestamp || new Date().toLocaleTimeString()
    
    groupUnreadCount.value++
    
    if (isGroupChat.value) {
      addMessage({
        sender: sender,
        content: content,
        timestamp: timestamp
      })
      groupUnreadCount.value = 0
    }
    
  } else if (data.type === 'userOnline') {
    if (!onlineUsers.value.includes(data.userId)) {
      onlineUsers.value.push(data.userId)
      onlineCount.value = onlineUsers.value.length
    }
    
  } else if (data.type === 'sendSuccess') {
    console.log('消息已送达:', data.message)
  }
}

function updateUnreadCount(sender) {
  if (!unreadCounts.value[sender]) {
    unreadCounts.value[sender] = 0
  }
  unreadCounts.value[sender]++
}

function clearUnreadCount(username) {
  if (username) {
    unreadCounts.value[username] = 0
  }
}

function addMessage(message) {
  chatMessages.value.push(message)
  nextTick(() => {
    scrollToBottom()
  })
}

function scrollToBottom() {
  if (messageContainer.value) {
    messageContainer.value.scrollTop = messageContainer.value.scrollHeight
  }
}

function selectGroupChat() {
  if (currentChatUser.value.username) {
    clearUnreadCount(currentChatUser.value.username)
  }
  
  isGroupChat.value = true
  activeUser.value = 'group-chat'
  chatMessages.value = []
}

function selectUser(index) {
  if (currentChatUser.value.username) {
    clearUnreadCount(currentChatUser.value.username)
  }
  
  isGroupChat.value = false
  selectedUserIndex.value = index
  activeUser.value = index.toString()
  chatMessages.value = []
}

function sendMessage() {
  const message = newMessage.value
  if (!message || !message.trim()) {
    alert('请输入消息内容')
    return
  }
  
  if (isGroupChat.value) {
    const messageData = {
      type: "group",
      sender: form.username,
      content: message,
      timestamp: new Date().toISOString()
    }
    
    console.log("发送群消息:", messageData)
    zhangsanSocket.value.send(JSON.stringify(messageData))
    
    addMessage({
      sender: form.username,
      content: message,
      timestamp: new Date().toLocaleTimeString()
    })
  } else {
    const receiverName = currentChatUser.value.username
    
    const messageData = {
      type: "private",
      sender: form.username,
      receiver: receiverName,
      content: message,
      timestamp: new Date().toISOString()
    }
    
    console.log("发送私聊消息:", messageData)
    zhangsanSocket.value.send(JSON.stringify(messageData))
    
    addMessage({
      sender: form.username,
      content: message,
      timestamp: new Date().toLocaleTimeString()
    })
  }
  
  newMessage.value = ''
}

</script>

<style scoped>
.all {
  display: flex;
  height: 100vh;
}

.el-aside {
  background-color: #f5f5f5;
  border-right: 1px solid #e6e6e6;
}

.menu-container {
  padding: 10px;
}

.menu-item {
  margin-bottom: 5px;
}

.menu-item-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}

.online-count {
  padding: 15px;
  text-align: center;
  background-color: #fff;
  border-top: 1px solid #e6e6e6;
  font-weight: bold;
}

.count {
  color: #409eff;
  font-size: 18px;
}

.chat-header {
  padding: 15px;
  border-bottom: 1px solid #e6e6e6;
  font-size: 16px;
  font-weight: bold;
  display: flex;
  align-items: center;
  gap: 10px;
}

.online-status {
  color: #67c23a;
  font-size: 12px;
}

.chat-container {
  height: calc(100vh - 300px);
  overflow-y: auto;
  padding: 15px;
  background-color: #f9f9f9;
}

.message {
  margin-bottom: 15px;
  padding: 10px;
  border-radius: 5px;
}

.my-message {
  background-color: #e1f3d8;
  margin-left: 20%;
  text-align: right;
}

.other-message {
  background-color: #fff;
  margin-right: 20%;
}

.message-sender {
  font-weight: bold;
  margin-bottom: 5px;
  color: #409eff;
}

.message-content {
  margin-bottom: 5px;
}

.message-time {
  font-size: 12px;
  color: #999;
}

.input-area {
  padding: 15px;
  background-color: #fff;
  border-top: 1px solid #e6e6e6;
}

.item {
  width: 100%;
}
</style>
