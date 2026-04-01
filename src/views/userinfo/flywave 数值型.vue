<template>
  <div ref="mapChart" style="height:100%" />
</template>

<script setup>
import * as echarts from 'echarts'
import { ref, onMounted, onUnmounted } from 'vue'
import china_json from "@/assets/china.json";

const mapChart = ref(null)
let mapChartInstance = null

// 模拟数据：包含城市和对应的数值
const cityData = ref([
  {name: '北京', value: 95, coordinates: [116.413387, 39.911588]},
  {name: '广州市', value: 85, coordinates: [113.2644, 23.1291]},
  {name: '成都市', value: 75, coordinates: [104.0657, 30.6598]},
  {name: '苏州市', value: 65, coordinates: [120.6195, 31.2995]},
  {name: '上海市', value: 90, coordinates: [121.4737, 31.2304]},
  {name: '深圳市', value: 88, coordinates: [114.0579, 22.5431]},
  {name: '杭州市', value: 80, coordinates: [120.1535, 30.2874]},
  {name: '南京市', value: 70, coordinates: [118.7674, 32.0415]},
  {name: '武汉市', value: 72, coordinates: [114.3054, 30.5931]},
  {name: '西安市', value: 68, coordinates: [108.953, 34.2779]},
  {name: '重庆市', value: 78, coordinates: [106.5516, 29.563]},
  {name: '天津市', value: 74, coordinates: [117.201, 39.0842]},
  {name: '青岛市', value: 66, coordinates: [120.3826, 36.0671]},
  {name: '厦门市', value: 62, coordinates: [118.0894, 24.4798]},
  {name: '长沙市', value: 71, coordinates: [112.9389, 28.2282]},
  {name: '郑州市', value: 69, coordinates: [113.6254, 34.7466]},
  {name: '沈阳市', value: 63, coordinates: [123.4315, 41.8057]},
  {name: '大连市', value: 61, coordinates: [121.6147, 38.914]},
  {name: '昆明市', value: 58, coordinates: [102.8332, 24.8797]},
  {name: '贵阳市', value: 55, coordinates: [106.6302, 26.647]},
  {name: '南宁市', value: 57, coordinates: [108.32006, 22.82402]},
  {name: '乌鲁木齐市', value: 45, coordinates: [87.6168, 43.7928]},
  {name: '拉萨市', value: 40, coordinates: [91.11, 29.97]},
  {name: '哈尔滨市', value: 52, coordinates: [126.5344, 45.8038]},
  {name: '长春市', value: 54, coordinates: [125.3235, 43.8171]},
  {name: '兰州市', value: 50, coordinates: [103.8343, 36.0611]},
  {name: '西宁市', value: 48, coordinates: [101.7778, 36.6173]},
  {name: '银川市', value: 46, coordinates: [106.2309, 38.4872]},
  {name: '呼和浩特市', value: 53, coordinates: [111.7492, 40.8423]},
  {name: '太原市', value: 59, coordinates: [112.5489, 37.8706]},
  {name: '石家庄市', value: 60, coordinates: [114.5149, 38.0423]},
  {name: '济南市', value: 67, coordinates: [117.1205, 36.6512]},
  {name: '合肥市', value: 64, coordinates: [117.2272, 31.8206]},
  {name: '南昌市', value: 62, coordinates: [115.8581, 28.6832]},
  {name: '福州市', value: 61, coordinates: [119.2965, 26.0745]},
  {name: '海口市', value: 56, coordinates: [110.1999, 20.0442]},
  {name: '三亚市', value: 54, coordinates: [109.5119, 18.2528]},
  {name: '香港', value: 92, coordinates: [114.1694, 22.3193]},
  {name: '澳门', value: 82, coordinates: [113.5491, 22.1987]},
  {name: '台北市', value: 79, coordinates: [121.5654, 25.033]},
])

// 颜色分级配置 - 根据数值范围显示不同颜色
const colorRanges = [
  { min: 90, max: 100, color: '#c23531' }, // 深红 - 高
  { min: 80, max: 89, color: '#d48265' },  // 红
  { min: 70, max: 79, color: '#ff9d6a' },  // 橙红
  { min: 60, max: 69, color: '#ffc56a' },  // 橙黄
  { min: 50, max: 59, color: '#ffe66a' },  // 黄
  { min: 40, max: 49, color: '#91c7ae' },  // 青
  { min: 0, max: 39, color: '#749f83' },   // 深青 - 低
]

// 获取城市对应的颜色
function getCityColor(value) {
  for (const range of colorRanges) {
    if (value >= range.min && value <= range.max) {
      return range.color
    }
  }
  return '#91c7ae' // 默认颜色
}

// 处理飞线数据
function processLinesData() {
  const centerCity = cityData.value[0] // 第一个城市作为中心点
  const linesData = []
  
  cityData.value.slice(1).forEach(city => {
    linesData.push({
      coords: [
        [city.coordinates[0], city.coordinates[1]],
        [centerCity.coordinates[0], centerCity.coordinates[1]]
      ],
      lineStyle: {
        color: getCityColor(city.value),
        width: 1,
        opacity: 0.6,
        curveness: 0.2
      }
    })
  })
  
  return linesData
}

// 处理散点数据
function processScatterData() {
  return cityData.value.map(city => ({
    name: city.name,
    value: city.coordinates,
    cityValue: city.value,
    itemStyle: {
      color: getCityColor(city.value)
    }
  }))
}

// 处理地图区域着色数据
function processMapVisualMapData() {
  const visualMapData = cityData.value.map(city => ({
    name: city.name,
    value: city.value
  }))
  
  // 找出所有省份（简化处理，实际项目中需要完整的省市对应关系）
  // 这里假设数据中的城市名对应地图中的区域名
  return visualMapData
}

function initChart() {
  if (!mapChart.value) return
  
  echarts.registerMap('china', china_json)
  mapChartInstance = echarts.init(mapChart.value, "macarons")
  
  const option = {
    backgroundColor: '#041347',
    title: {
      text: '中国城市数据分布图',
      subtext: '根据数值大小显示不同颜色',
      left: 'center',
      textStyle: {
        color: '#fff',
        fontSize: 18
      },
      subtextStyle: {
        color: '#ccc',
        fontSize: 14
      }
    },
    tooltip: {
      trigger: 'item',
      formatter: function(params) {
        if (params.componentType === 'series' && params.seriesType === 'effectScatter') {
          return `${params.name}<br/>数值: ${params.data.cityValue}<br/>经度: ${params.value[0]}<br/>纬度: ${params.value[1]}`
        }
        if (params.componentType === 'series' && params.seriesType === 'lines') {
          return ''
        }
        if (params.componentType === 'geo') {
          return `${params.name}<br/>数值: ${params.value || '暂无数据'}`
        }
        return params.name
      },
      backgroundColor: 'rgba(0,0,0,0.7)',
      borderColor: '#333',
      textStyle: {
        color: '#fff'
      }
    },
    visualMap: {
      type: 'continuous',
      min: 0,
      max: 100,
      calculable: true,
      inRange: {
        color: colorRanges.map(range => range.color).reverse()
      },
      textStyle: {
        color: '#fff'
      },
      left: 'left',
      bottom: 'bottom',
      formatter: function(value) {
        for (const range of colorRanges) {
          if (value >= range.min && value <= range.max) {
            return `${range.min}-${range.max}`
          }
        }
        return value
      }
    },
    geo: [
      {
        map: 'china',
        aspectScale: 1,
        zoom: 1.2,
        layoutCenter: ['50%', '50%'],
        layoutSize: '100%',
        show: true,
        roam: true,
        label: {
          show: false,
          color: '#fff',
        },
        itemStyle: {
          areaColor: {
            type: 'linear',
            x: 1200,
            y: 0,
            x2: 0,
            y2: 0,
            colorStops: [
              {
                offset: 0,
                color: 'rgba(3,27,78,0.75)',
              },
              {
                offset: 1,
                color: 'rgba(58,149,253,0.75)',
              },
            ],
            global: true,
          },
          borderColor: 'rgba(192,243,251,0.5)',
          borderWidth: 0.8,
        },
        emphasis: {
          itemStyle: {
            areaColor: 'rgba(0,254,233,0.6)',
          },
          label: {
            show: true,
            color: '#fff',
          },
        }
      },
      // 重影效果
      {
        type: 'map',
        map: 'china',
        zlevel: -1,
        aspectScale: 1,
        zoom: 1.2,
        layoutCenter: ['50%', '51%'],
        layoutSize: '100%',
        roam: false,
        silent: true,
        itemStyle: {
          borderWidth: 1,
          borderColor: 'rgba(58,149,253,0.8)',
          shadowColor: 'rgba(172, 122, 255,0.5)',
          shadowOffsetY: 5,
          shadowBlur: 15,
          areaColor: 'rgba(5,21,35,0.1)',
        }
      }
    ],
    series: [
      // 地图区域着色
      {
        type: 'map',
        mapType: 'china',
        geoIndex: 0,
        aspectScale: 1,
        data: processMapVisualMapData(),
        itemStyle: {
          normal: {
            areaColor: 'rgba(58,149,253,0.3)',
            borderColor: 'rgba(192,243,251,0.5)',
          },
          emphasis: {
            areaColor: 'rgba(0,254,233,0.3)',
          }
        },
        label: {
          show: false
        }
      },
      // 飞线图
      {
        type: 'lines',
        zlevel: 2,
        coordinateSystem: 'geo',
        effect: {
          show: true,
          period: 4,
          trailLength: 0.02,
          symbol: 'arrow',
          symbolSize: 5,
        },
        lineStyle: {
          width: 1,
          opacity: 0.6,
          curveness: 0.2,
        },
        data: processLinesData(),
      },
      // 散点图 - 中心点
      {
        type: 'effectScatter',
        coordinateSystem: 'geo',
        zlevel: 3,
        data: [cityData.value[0]],
        symbolSize: 18,
        rippleEffect: {
          brushType: 'stroke',
          scale: 6
        },
        itemStyle: {
          color: getCityColor(cityData.value[0].value),
          borderColor: '#FFF',
          borderWidth: 2
        },
        label: {
          show: true,
          formatter: '{b}\n{cityValue}',
          position: 'top',
          color: '#FFF',
          fontSize: 14,
          fontWeight: 'bold',
          shadowBlur: 10,
          shadowColor: 'rgba(0, 0, 0, 1)',
          padding: [5, 5, 5, 5]
        },
        emphasis: {
          scale: true
        }
      },
      // 散点图 - 其他城市
      {
        type: 'effectScatter',
        coordinateSystem: 'geo',
        zlevel: 3,
        data: processScatterData().slice(1),
        symbolSize: 14,
        rippleEffect: {
          brushType: 'stroke',
          scale: 4
        },
        itemStyle: {
          borderColor: '#FFF',
          borderWidth: 1
        },
        label: {
          show: true,
          formatter: function(params) {
            return params.data.name
          },
          position: 'top',
          color: '#FFF',
          fontSize: 12,
          shadowBlur: 10,
          shadowColor: 'rgba(0, 0, 0, 1)',
        },
        emphasis: {
          scale: true
        }
      }
    ]
  }
  
  mapChartInstance.setOption(option)
  
  // 添加点击事件
  mapChartInstance.on('click', function(params) {
    console.log('点击城市:', params)
    if (params.componentType === 'series' && params.seriesType === 'effectScatter') {
      // 可以在这里处理点击事件，比如显示详细信息
      alert(`点击城市: ${params.name}\n数值: ${params.data.cityValue}`)
    }
  })
}

function resizeChart() {
  if (mapChartInstance) {
    mapChartInstance.resize()
  }
}

onMounted(() => {
  initChart()
  window.addEventListener('resize', resizeChart)
})

onUnmounted(() => {
  window.removeEventListener('resize', resizeChart)
  if (mapChartInstance) {
    mapChartInstance.dispose()
  }
})
</script>

<style scoped>
/* 如果需要添加额外的样式 */
</style>