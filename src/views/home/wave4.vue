<template>
  <div ref="chart" style="width:100%;height:100%;"></div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import 'echarts-gl';
import * as echarts from 'echarts';

let option = {
  title: {
    text: 'Pyramid Funnel',
    textStyle: {
      color: '#ffffff'
    }
  },
  tooltip: {
    trigger: 'item',
    formatter: '{a} <br/>{b} : {c}%',
    textStyle: {
      color: '#ffffff'
    }
  },
  toolbox: {
    feature: {
      dataView: { readOnly: false },
      restore: {},
      saveAsImage: {}
    }
  },
  legend: {
    data: ['Show', 'Click', 'Visit', 'Inquiry', 'Order'],
    textStyle: {
      color: '#ffffff'
    }
  },
  series: [
    {
      name: 'Funnel',
      type: 'funnel',
      left: '10%',
      top: 60,
      bottom: 60,
      width: '80%',
      min: 0,
      max: 100,
      minSize: '0%',
      maxSize: '100%',
      sort: 'ascending', // 改为 ascending 实现正三角形
      gap: 2,
      label: {
        show: true,
        position: 'inside',
        color: '#ffffff'
      },
      labelLine: {
        length: 10,
        lineStyle: {
          width: 1,
          type: 'solid'
        }
      },
      itemStyle: {
        borderColor: '#fff',
        borderWidth: 1
      },
      emphasis: {
        label: {
          fontSize: 20,
          color: '#ffffff'
        }
      },
      data: [
        { value: 60, name: 'Visit' },
        { value: 40, name: 'Inquiry' },
        { value: 20, name: 'Order' },
        { value: 80, name: 'Click' },
        { value: 100, name: 'Show' }
      ]
    }
  ]
};

const chart = ref(null);
let myChart = null;

// resize处理函数
const handleResize = () => {
  if (myChart) {
    myChart.resize();
  }
};

onMounted(() => {
  window.requestAnimationFrame(() => {
    if (chart.value) {
      myChart = echarts.init(chart.value);
      myChart.setOption(option);
      window.addEventListener('resize', handleResize);
    }
  });
});

// 清理资源
onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
  if (myChart) {
    myChart.dispose();
  }
});
</script>