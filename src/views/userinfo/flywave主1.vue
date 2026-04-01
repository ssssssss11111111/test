<template>
  <div ref="mapChart" style="height:100%" />
</template>

<script setup>
import * as echarts from 'echarts'
import { ref, onMounted } from 'vue'
import china_json from "@/assets/china.json";

const mapChart = ref(null)
const data = ref([
  {name: '北京', value: [116.413387,39.911588], category: '一线城市'},
  {name: '广州市', value: [113.2644, 23.1291], category: '一线城市'},
  {name: '成都市', value: [104.0657, 30.6598], category: '新一线城市'},
  {name: '苏州市', value: [120.6195, 31.2995], category: '新一线城市'},
  {name: '北京市', value: [116.404, 39.9042], category: '一线城市'},
  {name: '连云港市', value: [119.1676, 34.5934], category: '其他城市'},
  {name: '南京市', value: [118.7674, 32.0415], category: '新一线城市'},
  {name: '杭州市', value: [120.1535, 30.2874], category: '新一线城市'},
  {name: '乌鲁木齐市', value: [87.6168, 43.7928], category: '西部城市'},
  {name: '拉萨市', value: [91.11, 29.97], category: '西部城市'},
  {name: '西安市', value: [108.953, 34.2779], category: '新一线城市'},
  {name: '南宁市', value: [108.32006, 22.82402], category: '西部城市'},
])

// 按类别分组数据
const groupedData = ref({})
const categories = ref([])

onMounted(() => {
  // 数据分组
  groupDataByCategory()
  getList()
})

// 按类别分组数据
function groupDataByCategory() {
  const groups = {}
  const uniqueCategories = []
  
  data.value.forEach(item => {
    if (!groups[item.category]) {
      groups[item.category] = []
      uniqueCategories.push(item.category)
    }
    groups[item.category].push(item)
  })
  
  groupedData.value = groups
  categories.value = uniqueCategories
}

// 格式化点位飞线数据
function filterLines(filterData) {
  let dataLines = []
  let center = data.value[0].value // 飞线图终点的地位经纬度
  filterData.forEach((v) => {
    let lonLat = [v.value[0], v.value[1]]
    dataLines.push({
      coords: [lonLat, center],
    })
  })
  return dataLines
}

function getList() {
  echarts.registerMap('china', china_json )
  const mapChartIntance = echarts.init(mapChart.value, "macarons")
  
  // 创建图例数据
  const legendData = categories.value.map(category => ({
    name: category,
    icon: 'circle',
    itemStyle: {
      // 这里可以设置图例图标的样式，需要与series中的样式对应
      color: getColorByCategory(category)
    }
  }))
  
  mapChartIntance.setOption({
    // 添加图例配置
    legend: {
      type: 'scroll', // 图例类型：scroll 可滚动
      orient: 'horizontal', // 水平方向
      left: 'center', // 居中
      top: 'bottom', // 底部显示
      padding: [10, 50], // 内边距
      itemGap: 20, // 图例每项之间的间隔
      textStyle: {
        color: '#fff',
        fontSize: 12
      },
      pageButtonItemGap: 5, // 翻页按钮间隔
      pageButtonGap: 10, // 翻页按钮与图例项的间隔
      pageButtonPosition: 'end', // 翻页按钮位置
      pageTextStyle: {
        color: '#fff'
      },
      data: legendData
    },
    // 图例选择事件处理
    tooltip: {
      trigger: 'item',
      formatter: function(params) {
        if (params.seriesType === 'effectScatter') {
          return `${params.name}<br/>分类：${params.data.category || '未分类'}<br/>坐标：${params.value.join(',')}`
        }
        return params.name
      }
    },
    series: [
      {
        type: 'lines', // 飞线图
        zlevel: 2,
        effect: {
          show: true,
          period: 3, //箭头指向速度，值越小速度越快
          trailLength: 0.03, //特效尾迹长度[0,1]值越大，尾迹越长重
          symbol: 'arrow', //箭头图标
          symbolSize: 6, //图标大小
        },
        lineStyle: {
          //线条颜色
          color: 'black',
          width: 1, //尾迹线条宽度
          opacity: 1, //尾迹线条透明度
          curveness: 0.3, //尾迹线条曲直度
        },
        data: filterLines(data.value),
        symbol: ['none', 'circle'], //飞线起点终点点位样式
        symbolSize: 10, // 飞线起点终点点位大小
      },
      // 为每个分类创建一个effectScatter系列
      ...categories.value.map((category, index) => ({
        type: 'effectScatter',
        name: category, // 系列名称，对应图例
        coordinateSystem: 'geo',
        data: groupedData.value[category],
        symbolSize: 14,
        zlevel: 1,
        rippleEffect: {
          brushType: 'fill',
          scale: 4
        },
        itemStyle: {
          normal: {
            color: getColorByCategory(category), // 根据分类设置颜色
            borderColor: '#FFF',
            borderWidth: '2'
          },
        },
        label: {
          show: true,
          color: "#FFF",
          formatter(value) {
            return value.name
          },
          position: 'top',
          shadowBlur: 10,
          padding: [0, 0, 6, 0],
          shadowColor: 'rgba(0, 0, 0, 1)',
          shadowOffsetX: 5,
          shadowOffsetY: 5,
          fontSize: 14,
        },
      }))
    ],
    geo: [
      // ... 原有的geo配置保持不变
      {
        map: 'china',
        aspectScale: 1,
        zoom: 1.2,
        layoutCenter: ['50%', '50%'],
        layoutSize: '100%',
        show: true,
        roam: false,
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
                //主
                offset: 0,
                // color: 'rgba(3,27,78,0.75)',
                color: 'red',
              },
              {
                offset: 1,
                // color: 'rgba(58,149,253,0.75)',
                color: 'black',
              },
            ],
            global: true,
          },
          borderColor: 'pink',
          borderWidth: 0.8,
        },
        emphasis: {
          itemStyle: {
            show: false,
            color: '#fff',
            //悬停颜色
            areaColor: 'pink',
          },
          label: {
            show: true,
            color: '#fff',
          },
        }
      },
      // 重影配置...
    ],
  })
  
  // 添加图例选择事件
  mapChartIntance.on('legendselectchanged', function(params) {
    // 当图例选择变化时，可以添加自定义逻辑
    console.log('图例选择变化:', params)
  })
  
  window.addEventListener("resize", () => {
    mapChartIntance.resize();
  })
}

// 根据分类获取颜色
function getColorByCategory(category) {
  const colorMap = {
    '一线城市': '#ff435a',
    '新一线城市': '#52c41a',
    '西部城市': '#faad14',
    '其他城市': '#1890ff',
    // 添加更多分类颜色...
  }
  return colorMap[category] || '#722ed1' // 默认颜色
}
</script>