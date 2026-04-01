<template>

</template>
<script>
import { ref, onMounted, reactive, watch, computed,getCurrentInstance } from 'vue'
const instance = getCurrentInstance();
const ws = instance.appContext.config.globalProperties.$ws;
onMounted(() => {

setWaveUrlData()
if (ws) {
      initpassware()
  }

  window.addEventListener("wss_on_msg_ws", handleWebSocketMessage);
 
})
function initpassware() {
  if (ws) {  
      ws.GetStatus("ws")
  }
}
function setWaveUrlData() {
console.log("waaaa",ws)
let s = CONFIG.WSS_URL_TASK;
ws.InitWss("ws", s);
}
function handleWebSocketMessage(event) {
  let res = event.detail.cmd

  if (res == "connect") {
      receiveMessage()
  }
 

  
}
function receiveMessage() {
let message = {
      cmd: "initConn",
      data: {
          uid: "123",
          
      }
  }
  const cmdData = JSON.stringify(message);
  if (ws) {
      ws.Send('ws', cmdData);

  } else {
      ElMessage({
          message: 'WebSocket 未连接.',
          type: 'error',
          grouping: true,
      });
  }
}

</script>