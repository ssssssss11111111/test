<!-- src/views/info/info.vue -->
<template>
  <div ref="chart" class="wave-chart"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'

const chart = ref(null)
let myChart = null

// 生成模拟数据
const generateData = () => {
  const data = []
  for (let i = 0; i <= 5; i += 0.1) {
    // 生成一些示例数据，你可以根据需要修改这个函数
    const value = Math.sin(i) * 2 + 2
    data.push([i, value])
  }
  return data
}

// ECharts 配置项
const option = {
  xAxis: {
    type: 'category',
    data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    axisLabel: {
      color: '#ffffff',
      formatter: '{value}'
    },
    axisLine: {
      lineStyle: {
        color: '#ffffff'
      }
    },
  },
  yAxis: {
    type: 'value',
    axisLabel: {
      color: '#ffffff',
      formatter: '{value}'
    },
    axisLine: {
      lineStyle: {
        color: '#ffffff'
      }
    },
    axisTick: {
      show: true,
      lineStyle: {
        color: '#ffffff'
      }
    },
    splitLine: {
      show: true,
      lineStyle: {
        color: '#ffffff',
        type: 'dashed',
        opacity: 0.5
      }
    }
  },
  series: [
    {
      data: [150, 230, 224, 218, 135, 147, 260],
      type: 'line',
      lineStyle: {
        color: '#ffffff',
        width: 2
      },
      areaStyle: {
        color: 'rgba(255, 255, 255, 0.1)'
      }
    }
  ]
};
// 初始化图表
const initChart = () => {
  if (chart.value) {
    myChart = echarts.init(chart.value)
    myChart.setOption(option)
  }
}

// 调整图表大小
const resizeChart = () => {
  if (myChart) {
    myChart.resize()
  }
}

onMounted(() => {
  initChart()
  window.addEventListener('resize', resizeChart)
})

onUnmounted(() => {
  window.removeEventListener('resize', resizeChart)
  if (myChart) {
    myChart.dispose()
  }
})

// 提供给父组件的方法
defineExpose({
  resize: resizeChart
})
</script>

<style scoped>
.wave-chart {
  height: 300px;
}
</style>