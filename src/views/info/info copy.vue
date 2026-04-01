<template>
  <div class="dashboard-container">
   <!-- 头部标题区域 -->
   <div class="header">
      <dv-decoration-8 class="header-decoration" />
      <div class="title">数据可视化大屏展示</div>
      <dv-decoration-8 class="header-decoration" />
    </div>
    <!-- z左侧 -->
<div style="width:30%;display: flex;">
  <div>
  <dv-border-box12 style="width: 100%; height: 400px;">
    <div style="display: flex; justify-content: center; align-items: center; height: 100%;">
      dv-border-box-12
    </div>
    <dv-charts :option="regionChartOption" class="chart-container" />
    
  </dv-border-box12>
</div>

<div>

<dv-active-ring-chart :config="conf" style="width:300px;height:300px"/>
</div>

</div>
<!-- 右侧 -->
<div>
  <wave></wave>
</div>


 

  </div>
</template>

<script setup lang="ts">
import { ref, onMounted,reactive } from 'vue'
import { BorderBox12 as DvBorderBox12 } from '@kjgl77/datav-vue3'
import wave from "./wave.vue"
const handelClick = ()=>{
  width.value += 2
  borderRef.value?.initWH()
}

const conf = reactive({
  lineWidth: 24,
  digitalFlopStyle: {
    fill: 'pink',
  },
  data: [
    {
      name: '杭州',
      value: 98,
    },
    {
      name: '金华',
      value: 150,
    },
    {
      name: '宁波',
      value: 62,
    },
    {
      name: '太原',
      value: 54,
    },
  ],
})

// 销售图表配置
// 销售图表配置
const salesChartOption = ref({
  title: {
    text: '月度销售额'
  },
  xAxis: {
    data: ['1月', '2月', '3月', '4月', '5月', '6月']
  },
  yAxis: {},
  series: [
    {
      type: 'bar',
      data: [120, 200, 150, 80, 70, 110],
      itemStyle: {
        color: '#ffffff' // 设置柱状图为白色
      }
    }
  ]
})

// 用户图表配置
const userChartOption = ref({
  title: {
    text: '用户增长趋势'
  },
  xAxis: {
    data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
  },
  yAxis: {},
  series: [
    {
      type: 'line',
      data: [120, 200, 150, 80, 70, 110, 130]
    }
  ]
})

// 地区图表配置
const regionChartOption = ref({
  title: {
    text: '地区销售占比'
  },
  series: [
    {
      type: 'pie',
      data: [
        { name: '华东', value: 45 },
        { name: '华南', value: 30 },
        { name: '华北', value: 25 }
      ]
    }
  ]
})

// 环形图配置
const ringChartConfig = ref({
  data: [
    { name: '订单量', value: 35 },
    { name: '用户数', value: 90 },
    { name: '销售额', value: 50 }
  ]
})

// 滚动面板配置
const scrollBoardConfig = ref({
  header: ['时间', '指标', '数值'],
  data: [
    ['2023-06-01', '访问量', '123,456'],
    ['2023-06-01', '订单数', '1,234'],
    ['2023-06-01', '转化率', '3.2%'],
    ['2023-06-02', '访问量', '134,567'],
    ['2023-06-02', '订单数', '1,345']
  ]
})

onMounted(() => {
  // 在这里可以添加定时更新数据的逻辑
  console.log('大屏组件已加载')
})
</script>

<style scoped>
.dashboard-container {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #0f2c5a, #1a3d6d);
  color: #fff;
  overflow: hidden;
  position: relative;
}

.header {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

.header-decoration {
  width: 300px;
  height: 40px;
}

.title {
  font-size: 32px;
  font-weight: bold;
  margin: 0 20px;
  color: #00ffff;
  text-shadow: 0 0 10px rgba(0, 255, 255, 0.7);
}

.main-content {
  display: flex;
  padding: 20px;
  height: calc(100% - 120px);
}

.left-panel, .right-panel {
  width: 25%;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.center-panel {
  width: 50%;
  padding: 0 20px;
  display: flex;
  align-items: center;
}

.panel-item {
  flex: 1;
}

.border-box {
  width: 100%;
  height: 100%;
  padding: 15px;
}

.chart-title {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 10px;
  color: #00ffff;
}

.chart-container {
  width: 100%;
  height: calc(100% - 30px);
  
}

.center-content {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.main-title {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 20px;
  color: #00ffff;
}

.ring-chart {
  width: 100%;
  height: calc(100% - 50px);
}

.scroll-board {
  width: 100%;
  height: calc(100% - 30px);
}

.decoration-11 {
  position: absolute;
  bottom: 20px;
  left: 20px;
  width: 200px;
  height: 60px;
}

.decoration-text {
  color: #00ff00;
  font-weight: bold;
  text-align: center;
  line-height: 60px;
}

.decoration-12 {
  position: absolute;
  bottom: 20px;
  right: 20px;
  width: 150px;
  height: 150px;
}
</style>