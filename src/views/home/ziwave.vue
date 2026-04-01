<template>
  <div ref="chart" style="width:100%;height:100%;"></div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import 'echarts-gl';
import * as echarts from 'echarts';
import china_json from "@/assets/china.json"
// 基础数据
const baseData = [820, 932, 901, 934, 1290, 1330, 1320];
// 城市数据
const provinceData = ref([
  {name: '北京市', value: 100},
  {name: '广东省', value: 300},
  {name: '四川省', value: 200},
  {name: '江苏省', value: 150},
  {name: '新疆维吾尔自治区', value: 80},
  {name: '西藏自治区', value: 50},
  {name: '陕西省', value: 120},
  {name: '广西壮族自治区', value: 90},
])

const cityData = ref([
  {name: '北京', value: [116.413387,39.911588, 100]},
  {name: '广州', value: [113.2644, 23.1291, 80]},
  {name: '成都', value: [104.0657, 30.6598, 70]},
  {name: '苏州', value: [120.6195, 31.2995, 60]},
  {name: '连云港', value: [119.1676, 34.5934, 40]},
  {name: '南京', value: [118.7674, 32.0415, 90]},
  {name: '杭州', value: [120.1535, 30.2874, 85]},
  {name: '乌鲁木齐', value: [87.6168, 43.7928, 30]},
  {name: '拉萨', value: [91.11, 29.97, 25]},
  {name: '西安', value: [108.953, 34.2779, 75]},
  {name: '南宁', value: [108.32006, 22.82402, 55]},
])
let option = {
    backgroundColor: "rgba(0,0,0,0)",
    tooltip: {
      show: true,
      trigger: 'item',
      formatter: function (params) {
        if (params.seriesType === 'map') {
          return params.name + "：" + (params.data ? params.data.value : '暂无数据')
        } else if (params.seriesType === 'effectScatter') {
          return params.name + "：" + params.data.value[2]
        }
        return params.name
      },
      backgroundColor: "rgba(0,0,0,.6)",
      borderColor: "rgba(147, 235, 248, .8)",
      textStyle: {
        color: "#FFF",
      },
    },
    visualMap: {
      left: 20,
      bottom: 20,
      pieces: [
        { gte: 1000, label: "1000个以上" },
        { gte: 600, lte: 999, label: "600-999个" },
        { gte: 200, lte: 599, label: "200-599个" },
        { gte: 50, lte: 199, label: "49-199个" },
        { gte: 10, lte: 49, label: "10-49个" },
        { lte: 9, label: "1-9个" },
      ],
      inRange: {
        color: [
          "#c3d7df",
          "#5cb3cc",
          "#8abcd1",
          "#66a9c9",
          "#2f90b9",
          "#1781b5",
        ],
      },
      textStyle: {
        color: "#fff",
      },
    },
    geo: {
      map: 'china',
      roam: false,
      selectedMode: false,
      zoom: 1.2,
      top: 45,
      show: true,
      label: {
        show: false,
      },
      itemStyle: {
        borderColor: "rgba(147, 235, 248, .8)",
        borderWidth: 1,
        areaColor: {
          type: "radial",
          x: 0.5,
          y: 0.5,
          r: 0.8,
          colorStops: [
            {
              offset: 0,
              color: "rgba(147, 235, 248, 0)",
            },
            {
              offset: 1,
              color: "rgba(147, 235, 248, .2)",
            },
          ],
          globalCoord: false,
        },
        shadowColor: "rgba(128, 217, 248, .3)",
        shadowOffsetX: -2,
        shadowOffsetY: 2,
        shadowBlur: 10,
      },
      emphasis: {
        label: {
          show: false,
        },
        itemStyle: {
          areaColor: "#389BB7",
          borderWidth: 1,
        },
      }
    },
    series: [
      {
        name: 'MAP',
        type: 'map',
        map: 'china',
        data: provinceData.value,
        selectedMode: false,
        geoIndex: 0,
        top: 45,
        tooltip: {
          show: true,
        },
        label: {
          show: false,
        },
        emphasis: {
          label: {
            show: false,
          },
          itemStyle: {
            areaColor: "#389BB7",
            borderWidth: 1,
          },
        },
        itemStyle: {
          borderColor: "rgba(147, 235, 248, .8)",
          borderWidth: 1,
          areaColor: {
            type: "radial",
            x: 0.5,
            y: 0.5,
            r: 0.8,
            colorStops: [
              {
                offset: 0,
                color: "rgba(147, 235, 248, 0)",
              },
              {
                offset: 1,
                color: "rgba(147, 235, 248, .2)",
              },
            ],
            globalCoord: false,
          },
          shadowColor: "rgba(128, 217, 248, .3)",
          shadowOffsetX: -2,
          shadowOffsetY: 2,
          shadowBlur: 10,
        },
      },
      {
        name: '散点图',
        type: 'effectScatter',
        coordinateSystem: 'geo',
        data: cityData.value,
        symbolSize: function (val) {
          return 4;
        },
        legendHoverLink: true,
        showEffectOn: "render",
        rippleEffect: {
          scale: 6,
          color: "rgba(255,255,255, 1)",
          brushType: "fill",
        },
        label: {
          formatter: (param) => {
            return param.name.slice(0, 2);
          },
          fontSize: 11,
          offset: [0, 2],
          position: "bottom",
          textBorderColor: "#fff",
          textShadowColor: "#000",
          textShadowBlur: 10,
          textBorderWidth: 0,
          color: "#FFF",
          show: true,
        },
        itemStyle: {
          color: "rgba(255,255,255,1)",
          borderColor: "rgba(2255,255,255,2)",
          borderWidth: 4,
          shadowColor: "#000",
          shadowBlur: 10,
        },
      }
    ]
  }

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
      echarts.registerMap('china', china_json)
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