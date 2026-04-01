<template>
  <div class="map-container">
    <div ref="mapChart" style="height:100%; width:100%;" />
  </div>
</template>

<script setup>
import * as echarts from 'echarts'
import { ref, onMounted, onUnmounted } from 'vue'
// 假设你已经有中国地图的JSON数据
// 如果是从文件导入，确保路径正确
// 如果是从网络获取，可以使用axios或fetch
import china_json from "@/assets/jilin.json"
const mapChart = ref(null)
let chartInstance = null

// 省份颜色配置
const provinceColors = {
  '北京市': '#5470c6',
  '天津市': '#91cc75',
  '河北省': '#fac858',
  '山西省': '#ee6666',
  '内蒙古自治区': '#73c0de',
  '辽宁省': '#3ba272',
  '吉林省': '#fc8452',
  '黑龙江省': '#9a60b4',
  '上海市': '#ea7ccc',
  '江苏省': '#60acfc',
  '浙江省': '#32d3eb',
  '安徽省': '#5b8ff9',
  '福建省': '#f6bd16',
  '江西省': '#e86452',
  '山东省': '#6dc8ec',
  '河南省': '#945fb9',
  '湖北省': '#ff9845',
  '湖南省': '#1e9493',
  '广东省': '#f6903d',
  '广西壮族自治区': '#a4a4fd',
  '海南省': '#4ecdc4',
  '重庆市': '#c23531',
  '四川省': '#2f4554',
  '贵州省': '#61a0a8',
  '云南省': '#d48265',
  '西藏自治区': '#749f83',
  '陕西省': '#ca8622',
  '甘肃省': '#bda29a',
  '青海省': '#6e7074',
  '宁夏回族自治区': '#546570',
  '新疆维吾尔自治区': '#c4ccd3',
  '香港特别行政区': '#b3cde3',
  '澳门特别行政区': '#ccebc5',
  '台湾省': '#decbe4'
}

// 模拟数据
const provinceData = [
  { name: '北京市', value: 100 },
  { name: '天津市', value: 80 },
  { name: '河北省', value: 120 },
  { name: '山西省', value: 90 },
  { name: '内蒙古自治区', value: 70 },
  { name: '辽宁省', value: 110 },
  { name: '吉林省', value: 85 },
  { name: '黑龙江省', value: 95 },
  { name: '上海市', value: 130 },
  { name: '江苏省', value: 150 },
  { name: '浙江省', value: 140 },
  { name: '安徽省', value: 100 },
  { name: '福建省', value: 110 },
  { name: '江西省', value: 90 },
  { name: '山东省', value: 160 },
  { name: '河南省', value: 140 },
  { name: '湖北省', value: 120 },
  { name: '湖南省', value: 110 },
  { name: '广东省', value: 180 },
  { name: '广西壮族自治区', value: 95 },
  { name: '海南省', value: 75 },
  { name: '重庆市', value: 100 },
  { name: '四川省', value: 130 },
  { name: '贵州省', value: 85 },
  { name: '云南省', value: 95 },
  { name: '西藏自治区', value: 60 },
  { name: '陕西省', value: 105 },
  { name: '甘肃省', value: 80 },
  { name: '青海省', value: 65 },
  { name: '宁夏回族自治区', value: 70 },
  { name: '新疆维吾尔自治区', value: 85 },
  { name: '香港特别行政区', value: 90 },
  { name: '澳门特别行政区', value: 70 },
  { name: '台湾省', value: 110 }
]

// 如果地图JSON是从本地文件导入，这样处理：
// 方法1: 直接导入（推荐）
// import chinaJson from '@/assets/china.json'

// 方法2: 动态导入（如果JSON很大）
async function loadChinaMap() {
  try {
    // 如果是本地文件
    // const response = await import('@/assets/jilin.json')
    // return response.default
    
    // 或者从公共API获取（示例）
    // const response = await fetch('https://echarts.apache.org/examples/data/asset/geo/china.json')
    // return await response.json()
    
    // 如果已经通过import导入，直接返回
    // 这里假设你已经通过import导入了china_json
    return china_json // 使用你import进来的数据
  } catch (error) {
    console.error('加载地图数据失败:', error)
    return null
  }
}

onMounted(async () => {
  await initMap()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  if (chartInstance) {
    chartInstance.dispose()
    chartInstance = null
  }
  window.removeEventListener('resize', handleResize)
})

function handleResize() {
  if (chartInstance) {
    chartInstance.resize()
  }
}

async function initMap() {
  if (!mapChart.value) return
  
  // 加载地图数据
  const mapData = await loadChinaMap()
  if (!mapData) {
    console.error('无法加载地图数据')
    return
  }
  
  // 注册地图
  echarts.registerMap('china', mapData)
  
  // 初始化图表
  chartInstance = echarts.init(mapChart.value)
  
  // 准备数据
  const chartData = provinceData.map(item => ({
    name: item.name,
    value: item.value,
    itemStyle: {
      areaColor: provinceColors[item.name] || '#ccc',
      borderColor: '#fff',
      borderWidth: 1
    }
  }))
  
  const option = {
    backgroundColor: '#f8f9fa',
    tooltip: {
      trigger: 'item',
      formatter: function(params) {
        return `
          <div style="font-size: 14px; font-weight: bold; margin-bottom: 5px;">
            ${params.name}
          </div>
          <div style="color: #666;">
            数值: <span style="color: #1890ff; font-weight: bold;">${params.value || 0}</span>
          </div>
        `
      },
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderColor: '#1890ff',
      borderWidth: 1,
      textStyle: {
        color: '#333'
      },
      extraCssText: 'box-shadow: 0 2px 8px rgba(0,0,0,0.15); border-radius: 4px;'
    },
    visualMap: {
      show: false, // 隐藏默认的visualMap，因为我们用自定义颜色
      min: 0,
      max: 200,
      calculable: true
    },
    series: [
      {
        name: '中国地图',
        type: 'map',
        map: 'china',
        roam: false,
        zoom: 1.2,
        center: [105, 36],
        label: {
          show: true,
          fontSize: 12,
          color: '#333',
          formatter: function(params) {
            // 简写长省份名称
            const name = params.name
            if (name.includes('自治区') || name.includes('特别行政区')) {
              return name.replace(/自治区|特别行政区|壮族|维吾尔|回族/g, '')
            }
            return name
          }
        },
        data: chartData,
        emphasis: {
          itemStyle: {
            areaColor: '#1890ff',
            borderColor: '#096dd9',
            borderWidth: 2,
            shadowColor: 'rgba(0, 0, 0, 0.5)',
            shadowBlur: 10
          },
          label: {
            show: true,
            color: '#fff',
            fontSize: 14,
            fontWeight: 'bold'
          }
        },
        select: {
          itemStyle: {
            areaColor: '#52c41a'
          }
        }
      }
    ]
  }
  
  chartInstance.setOption(option)
}

// 如果需要在组件中暴露一些方法
defineExpose({
  getChartInstance: () => chartInstance
})
</script>

<style scoped>
.map-container {
  width: 100%;
  height: 100%;
  min-height: 500px;
  position: relative;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .map-container {
    min-height: 400px;
  }
}
</style>