<template>
    <div ref="chart" style="width:100%;height:100%;"></div>
  </template>
  
  <script setup>
  import { onMounted, onUnmounted, ref } from "vue";
  import 'echarts-gl';
  import * as echarts from 'echarts';
  
  // 基础数据主要变化是把 xAxis 和 yAxis 的配置互换，横向
  const baseData = [820, 932, 901, 934, 1290, 1330, 1320];
  
  let option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    yAxis: {
      type: 'category',
      data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      axisLabel: {
      color: '#ffffff' // 设置x轴字体为白色
    },
    },
    xAxis: {
      type: 'value',
      axisLabel: {
      color: '#ffffff' // 设置x轴字体为白色
    },
    },
    series: [
      {
        data: [120, 200, 150, 80, 70, 110, 130],
        type: 'bar',
        barWidth: '60%'
      },
      //流动效果
      {
      type: 'lines',
      coordinateSystem: 'cartesian2d',
      data: [120, 200, 150, 80, 70, 110, 130].map((item, index) => {
        return {
          coords: [
            [0, index],
            [item - 4, index]
          ]
        };
      }),
      effect: {
        show: true,
        period: 2.5,
        trailLength: 0.5, //控制拖尾长度
        symbolSize: 20,
        symbol:
          'path://M307.46000719101244,524.9919417770187 L320.064963732395,524.9919417770187 L323.95999229701675,510.4772043087195 L327.8550230764027,524.9919417770187 L340.45997740302056,524.9919417770187 L330.26237201075065,533.9624401818169 L334.15760211881354,548.4771776501146 L323.95999229701675,539.506434950185 L313.76238468998207,548.4771776501146 L317.6576159054294,533.9624401818169 L307.46000719101244,524.9919417770187 z',
        loop: true,
        color: '#fff' //流光颜色
      },
      lineStyle: {
        width: 0,
        opacity: 0.6,
        curveness: 0
      },
      z: 99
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