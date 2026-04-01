<template>
  <div class="centermap">
    <div class="maptitle">
      <div class="zuo"></div>
      <span class="titletext">设备分布图</span>
      <div class="you"></div>
    </div>
    <div class="mapwrap">
     
        <div class="quanguo" @click="showChinaMap" v-if="currentRegion !== 'china'">
          中国
        </div>
        <div ref="mapChart" style="height:100%" />
     
    </div>
  </div>
</template>

<script setup>
import * as echarts from 'echarts'
import { ref, onMounted } from 'vue'
import china_json from "@/assets/china.json"
 

const mapChart = ref(null)
const currentRegion = ref('china')
const mapChartInstance = ref(null)

// 模拟数据 - 实际项目中应从API获取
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

// 城市数据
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

onMounted(() => {
  initChart()
})

function showChinaMap() {
  currentRegion.value = 'china'
  renderChinaMap()
}

function initChart() {
  echarts.registerMap('china', china_json)
  mapChartInstance.value = echarts.init(mapChart.value, "macarons")
  renderChinaMap()
  
  // 监听窗口大小变化
  window.addEventListener("resize", () => {
    mapChartInstance.value.resize()
  })
  
  // 添加点击事件
  mapChartInstance.value.on('click', (params) => {
    // 这里可以添加跳转到省级地图的逻辑
    console.log('点击了:', params.name)
  })
}

function renderChinaMap() {
  const option = {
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
  
  mapChartInstance.value.setOption(option, true)
}
</script>

<style scoped>
.centermap {
  margin-bottom: 30px;
}

.centermap .maptitle {
  height: 60px;
  display: flex;
  justify-content: center;
  padding-top: 10px;
  box-sizing: border-box;
}

.centermap .maptitle .titletext {
  font-size: 28px;
  font-weight: 900;
  letter-spacing: 6px;
  background: linear-gradient(
    92deg,
    #0072ff 0%,
    #00eaff 48.8525390625%,
    #01aaff 100%
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin: 0 10px;
}

.centermap .maptitle .zuo,
.centermap .maptitle .you {
  background-size: 100% 100%;
  width: 29px;
  height: 20px;
  margin-top: 8px;
}

.centermap .maptitle .zuo {
  background: url("@/assets/img/xiezuo.png") no-repeat;
}

.centermap .maptitle .you {
  background: url("@/assets/img/xieyou.png") no-repeat;
}

.centermap .mapwrap {
  height: 548px;
  width: 100%;
  box-sizing: border-box;
  position: relative;
}

.centermap .mapwrap .quanguo {
  position: absolute;
  right: 20px;
  top: -46px;
  width: 80px;
  height: 28px;
  border: 1px solid #00eded;
  border-radius: 10px;
  color: #00f7f6;
  text-align: center;
  line-height: 26px;
  letter-spacing: 6px;
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0, 237, 237, 0.5),
    0 0 6px rgba(0, 237, 237, 0.4);
  z-index: 10;
}
</style>