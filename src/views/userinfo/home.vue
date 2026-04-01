<template>
  <div class="home">
    <div class="home1">

    </div>
    <div>
      <dv-border-box-8 style="width: 270px;height: 80px;">
  <div class="all"> 
    <div class="time-container">
      <div class="time">{{ currentTime.time }}</div>
      <div class="three">
        <div class="date">{{ currentTime.date }}</div>
        <div class="period">{{ currentTime.period }}</div>
        <div class="weekday">{{ currentTime.weekday }}</div>
      </div>
    </div>
     <!-- 添加垂直分割线 -->
     <div class="divider"></div>
    <div class="weather"></div>
    
   
    
    <div>
      <div class="weather1">晴</div>
      <div class="weather2">22°-30°</div>
      <div class="weather2">海淀区</div>
    </div>
  </div>
</dv-border-box-8>
<div class="china"><china ></china></div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import china from "./flywave.vue"
// 定义响应式数据存储当前时间
const currentTime = ref({
  time: '',
  date: '',
  weekday: '',
  period: ''
})
let timer = null

// 星期几映射数组
const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']

// 格式化时间函数
const formatTime = (date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const weekday = weekdays[date.getDay()] // 获取星期几
  let hours = date.getHours()
  console.log("hours", hours)
  const minutes = String(date.getMinutes()).padStart(2, '0')

  // 判断上午/下午
  let period = hours >= 12 ? 'PM' : 'AM'

  // // 转换为12小时制
  // if (hours === 0) {
  //   hours = 12  // 午夜 0:xx 显示为 12:xx AM
  // } else if (hours > 12) {
  //   hours = hours - 12  // 下午 13-23 点转换为 1-11 点
  // }

  const formattedHours = String(hours).padStart(2, '0')

  return {
    time: `${formattedHours}:${minutes}`,
    date: `${year}-${month}-${day}`,
    weekday: weekday,
    period: period
  }
}

// 更新时间函数
const updateTime = () => {
  currentTime.value = formatTime(new Date())
}

// 组件挂载后开始定时更新时间
onMounted(() => {
  updateTime() // 立即设置一次时间
  timer = setInterval(updateTime, 60000) // 每分钟更新一次（因为秒数变化对12小时制不重要）
})

// 组件卸载前清除定时器
onBeforeUnmount(() => {
  if (timer) {
    clearInterval(timer)
  }
})
</script>

<style>
.home {
  width: 100%;
  height: 100%;
  background-image: url("@/assets/Svg/index.png");
  background-repeat: no-repeat;
  /* background-size: cover; */
}

.home1 {
  width: 100%;
  /* 添加具体宽度 */
  height: 100px;
  /* 添加具体高度 */
  background-image: url("@/assets/Svg/标题1.svg");
  background-repeat: no-repeat;
  background-size: contain;
  /* 确保图片正确显示 */
}

.time-container {
  width: 200pxs;
  color: white;
   
  padding-top: 5px;
}

.time {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 3px;
  margin-left: 5px;
}

.date {
  font-size: 12px;
  margin-bottom: 3px;
  margin-left: 5px;
}

.weekday {
  font-size: 14px;
  margin-bottom: 3px;
  color: #ffcc00;
  margin-left: 5px;
  /* 给星期一个特别的颜色 */
}

.period {
  font-size: 12px;
  color: #ccc;
}

.weather {
  width:20%;
  /* 添加具体宽度 */
  height: 50px;
  /* 添加具体高度 */
  background-image: url("@/assets/Svg/天气1.svg");
  background-repeat: no-repeat;
  background-size: contain;
  margin-top: 7px;
  /* 确保图片正确显示 */
}
.all{
  display: flex;
}
.three{
  display: flex;
}
.weather1 {
  color: white;
  margin-top: 10px;
}
.weather2 {
  color: white;
  margin-top:2px;
}
.divider {
  width: 1px;
  height: 60px;
  background-color: #ccc;
  margin: 10px 5px;
  align-self: center;
}
.china{
  width: 100%;
  height: 500px;
}
</style>