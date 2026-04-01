<template>
    <div style="display: flex;">
      <div>
        <div style="width: 100px; height: 40px; background-color: aqua;" @click="but1()">A</div>
        <div style="width: 100px; height: 40px; background-color: blanchedalmond;" @click="but2()">B</div>
      </div>
  
      <div v-if="butA" class="chat-container">
        <div class="chat-messages">
          <div v-for="(message, index) in table" :key="index" class="message-row"
            :class="{ 'sent': message.sender === 'me', 'received': message.sender !== 'me' }">
            <div class="message-sender">{{ message.sender }}</div>
            <div class="message-bubble" :class="{ 'sent': message.sender === 'me', 'received': message.sender !== 'me' }">
              {{ message.content }}
            </div>
          </div>
        </div>
        <div class="chat-input-area">
          <el-input v-model="input" style="width: 240px" placeholder="请输入消息" />
          <el-button style="margin-left: 10px;" @click="send(input)">发送</el-button>
        </div>
      </div>
      <div v-if="butB">dsadjafdh</div>
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue'
  
  const input = ref('')
  const butA = ref(true)
  const butB = ref(false)
  
  const table = ref([
    { sender: 'A', content: '你好！这是一个聊天示例' },
    { sender: 'me', content: '你好！很高兴认识你' },
  ])
  
  function send(data) {
    // 修复：data 是字符串而不是 ref，应直接使用 data.trim()
    if (!data.trim()) return
    
    table.value.push({
      sender: 'me',
      content: data  // 修复：直接使用 data 而不是 data.value
    })
  
    setTimeout(() => {
      table.value.push({
        sender: 'A',
        content: generateReply(data)  // 修复：直接使用 data 而不是 data.value
      })
    }, 1000)
    
    input.value = ""
  }
  
  // 生成回复内容
  const generateReply = (message) => {
    const replies = [
      `我收到了你说的"${message}"`,
      '明白了，还有其他要说的吗？',
      '好的，我已经记录下来了',
      '谢谢你的消息！',
      '这很有趣，请继续分享',
      '我同意你的看法',
      `关于"${message}"，我也有一些想法...`,
      '你说得对！'
    ]
    return replies[Math.floor(Math.random() * replies.length)]
  }
  
  function but1() {
    butA.value = true
    butB.value = false
  }
  
  function but2() {
    butB.value = true
    butA.value = false
  }
  </script>
  
  <style scoped>
  .chat-container {
    width: 500px;
    height: 400px;
    border: 1px solid #ccc;
    display: flex;
    flex-direction: column;
    margin-left: 20px;
  }
  
  .chat-messages {
    flex: 1;
    overflow-y: auto;
    padding: 10px;
    display: flex;
    flex-direction: column;
  }
  
  .message-row {
    display: flex;
    margin-bottom: 10px;
  }
  
  .message-row.sent {
    justify-content: flex-end;
    flex-direction: row-reverse;
  }
  
  .message-row.received {
    justify-content: flex-start;
  }
  
  .message-sender {
    font-size: 12px;
    color: #666;
    margin: 0 5px;
    align-self: flex-end;
  }
  
  .message-bubble {
    padding: 8px 12px;
    border-radius: 15px;
    max-width: 70%;
    word-wrap: break-word;
  }
  
  .message-bubble.sent {
    background-color: #007bff;
    color: white;
    border-bottom-right-radius: 0;
  }
  
  .message-bubble.received {
    background-color: #e9ecef;
    color: black;
    border-bottom-left-radius: 0;
  }
  
  .chat-input-area {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px;
    border-top: 1px solid #ccc;
  }
  </style>