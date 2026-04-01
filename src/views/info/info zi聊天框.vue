<template>
<div style="display: flex;">
    <div>
        <div  style="width: 100px;height: 40px;background-color: aqua;"  @click="but1()">A</div>
    <div  style="width: 100px;height: 40px;background-color: blanchedalmond;" @click="but2()">B</div>
    </div>
    
    <div v-if="butA">
        <div v-for="(message, index) in table" :key="index">
        <div style="display:flex ;">
            <div class="right" v-if="message.sender == 'me'">{{ message.sender }}

            </div>
            <div v-if="message.sender == 'me'">
                {{ message.content }}
            </div>
        </div>
        <div style="display:flex ;">
            <div class="right" v-if="message.sender != 'me'">{{ message.sender }}

            </div>
            <div v-if="message.sender != 'me'">
                {{ message.content }}
            </div>
        </div>


    </div>
    <div class="all1">
        <el-input v-model="input" style="width: 240px" placeholder="Please input" />
        <el-button style=" margin-top: 60px" @click="send(input)">发送</el-button>
    </div>
    </div>
   <div  v-if="butB">dsadjafdh</div>
</div>
   
</template>
<script setup>
import { ref, onMounted, reactive, watch, computed } from 'vue'
const input = ref('')
const butA = ref(true)
const butB = ref(false)

const me = ref('')
const table = ref([
    { sender: 'A', content: '你好！这是一个聊天示例' },
    { sender: 'me', content: '你好！很高兴认识你' },
])
function send(data) {
    me.value = data
    table.value.push({
        sender: 'me',
        content: data
    }

    )
    setTimeout(() => {
        table.value.push({
            sender: 'A',
            content: generateReply(data)
        })
    }, 1000)
    input.value = ""

}


// 生成回复内容
const generateReply = (message) => {
    console.log("message", message)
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
function but1(){
    butA.value=true
    butB.value=false
}

function but2(){
    butB.value=true
    butA.value=false
}
</script>
<style scoped>
.all {
    width: 500px;
    height: 400px;
    border: 1px solid black;
}

.all1 {
    display: flex;
    justify-content: flex-end;

    width: 500px;
    height: 100px;
    border: 1px solid black;
}

.right {
    width: 100px;
    height: 50px;

}

.left {
    width: 30px;
    height: 50px;

}
</style>