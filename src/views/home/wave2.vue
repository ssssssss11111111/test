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
      boundaryGap: false,
      data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      axisLabel: {
      color: '#ffffff' // 设置x轴字体为白色
    },
    axisLine: {
      lineStyle: {
        color: '#ffffff' // 设置x轴线为白色
      }
    }
    },
    yAxis: {
      type: 'value',
      axisLabel: {
      color: '#ffffff' // 设置y轴字体为白色
    },
    axisLine: {
      lineStyle: {
        color: '#ffffff' // 设置y轴线为白色
      }
    }
    },
    series: [
      {
        data: baseData,
        type: 'line',
        // areaStyle: {
        //     color: '#ffffff'
        // },
        // lineStyle: {
        //   width: 2
        // }
      },
      // 添加流动效果系列
      {
        type: 'lines',
        coordinateSystem: 'cartesian2d',
        polyline: true,
        zlevel: 1,
        effect: {
          show: true,
          period: 1,
          symbolSize: 5,
          trailLength: 0.5,
          color: '#fff'
        },
        lineStyle: {
          color: '#fff',
          width: 0,
          opacity: 0
        },
        data: [
          // 生成流动路径数据必须为坐标数据
          [{ coord: [0, baseData[0]] }, { coord: [1, baseData[1]] }],
          [{ coord: [1, baseData[1]] }, { coord: [2, baseData[2]] }],
          [{ coord: [2, baseData[2]] }, { coord: [3, baseData[3]] }],
          [{ coord: [3, baseData[3]] }, { coord: [4, baseData[4]] }],
          [{ coord: [4, baseData[4]] }, { coord: [5, baseData[5]] }],
          [{ coord: [5, baseData[5]] }, { coord: [6, baseData[6]] }]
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