<template>
  <div ref="chart" style="width:100%;height:100%;"></div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import 'echarts-gl';
import * as echarts from 'echarts';

// 基础数据
const baseData = [820, 932, 901, 934, 1290, 1330, 1320];

let option = {
  xAxis: {
    type: 'category',
    data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  },
  yAxis: {
    type: 'value'
  },
  series: [
    {
      data: [120, 200, 150, 80, 70, 110, 130],
      type: 'bar',
      animation: true,
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#83bff6' },
          { offset: 0.5, color: '#188df0' },
          { offset: 1, color: '#188df0' }
        ])
      },
      emphasis: {
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#2378f7' },
            { offset: 0.7, color: '#2378f7' },
            { offset: 1, color: '#83bff6' }
          ])
        }
      }
    }
  ]
};

const chart = ref(null);
let myChart = null;
let timer = null;

// resize处理函数
const handleResize = () => {
  if (myChart) {
    myChart.resize();
  }
};

// 生成随机数据
const generateRandomData = () => {
  return baseData.map(value => {
    return Math.max(10, value + Math.random() * 100 - 50);
  });
};

// 更新图表数据
const updateChartData = () => {
  if (myChart) {
    const newData = generateRandomData();
    myChart.setOption({
      series: [{
        data: newData
      }]
    });
  }
};

onMounted(() => {
  window.requestAnimationFrame(() => {
    if (chart.value) {
      myChart = echarts.init(chart.value);
      myChart.setOption(option);
      window.addEventListener('resize', handleResize);
      
      // 设置定时器，每2秒更新一次数据
      timer = setInterval(updateChartData, 2000);
    }
  });
});

// 清理资源
onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
  if (timer) {
    clearInterval(timer);
  }
  if (myChart) {
    myChart.dispose();
  }
});
</script>