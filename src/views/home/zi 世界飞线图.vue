<template>
  <div class="container" ref="container"></div>
</template>

<script setup>
import * as echarts from 'echarts'
import { onMounted, ref } from 'vue'
import worldMapJson from '@/assets/world.json'

const container = ref(null)
let myChart = null

onMounted(() => {
  echarts.registerMap('world', worldMapJson)
  loadChart()
})

function loadChart() {
  myChart = echarts.init(container.value)

  // 飞线数据
  const data = [
    {
      fromName: 'CN',
      toName: 'US',
      coords: [
        [116.407526, 39.90403],
        [-74.006015, 40.712784]
      ]
    },
    {
      fromName: 'CN',
      toName: 'DE',
      coords: [
        [116.407526, 39.90403],
        [13.404954, 52.520008]
      ]
    },
    {
      fromName: 'CN',
      toName: 'MY',
      coords: [
        [116.407526, 39.90403],
        [101.686855, 3.139003]
      ]
    },
    {
      fromName: 'CN',
      toName: 'JP',
      coords: [
        [116.407526, 39.90403],
        [139.691711, 35.689499]
      ]
    },
    {
      fromName: 'CN',
      toName: 'AU',
      coords: [
        [116.407526, 39.90403],
        [151.2099, -33.865143]
      ]
    }
  ]

  // 节点数据，包含颜色信息
  const nodes = [
    { name: '北京', value: [116.407526, 39.90403], color: '#ff4d4f' },
    { name: '纽约', value: [-74.006015, 40.712784], color: '#1890ff' },
    { name: '柏林', value: [13.404954, 52.520008], color: '#722ed1' },
    { name: '吉隆坡', value: [101.686855, 3.139003], color: '#fa8c16' },
    { name: '东京', value: [139.691711, 35.689499], color: '#f5222d' },
    { name: '悉尼', value: [151.2099, -33.865143], color: '#52c41a' }
  ]

  const option = {
    backgroundColor: '#000c17',
    title: {
      text: '全球数据交互可视化',
      left: 'center',
      textStyle: {
        color: '#fff',
        fontSize: 18
      }
    },
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(0, 24, 51, 0.8)',
      borderColor: '#195BB9',
      borderWidth: 1,
      textStyle: {
        color: '#fff'
      },
      formatter: function (params) {
        if (params.seriesType === 'lines') {
          return `从 ${params.data.fromName} 到 ${params.data.toName}`
        } else {
          return params.name
        }
      }
    },
    legend: {
      orient: 'vertical',
      left: 'right',
      data: nodes.map((node) => node.name),
      textStyle: {
        color: '#fff'
      },
      itemWidth: 12,
      itemHeight: 12,
      itemGap: 10,
      formatter: function (name) {
        return name
      },
      icon: 'circle',
      selectedMode: false
    },
    geo: {
      map: 'world',
      roam: true,
      zoom: 1.2,
      layoutCenter: ['50%', '50%'],
      layoutSize: '95%',
      itemStyle: {
        normal: {
          // areaColor: '#0a2da0',
          // borderColor: '#195BB9',
          borderWidth: 0.5
        },
        emphasis: {
          // areaColor: '#0a36b9'
        }
      },
      // 移除所有文字标签
      label: {
        show: false
      }
    },
    series: [
      // 海洋背景
      {
        type: 'map',
        map: 'world',
        geoIndex: 0,
        showLegendSymbol: false,
        itemStyle: {
          normal: {
            // areaColor: '#001529',
            // borderColor: '#003366',
            borderWidth: 0.8
          },
          emphasis: {
            // areaColor: '#001529'
          }
        },
        animation: false
      },
      // 飞线层
      {
        type: 'lines',
        zlevel: 2,
        effect: {
          show: true,
          period: 6,
          trailLength: 0,
          trailWidth: 0,
          trailOpacity: 0,
          symbol: 'arrow',
          symbolSize: 8
        },
        lineStyle: {
          normal: {
            color: '#82afab',
            width: 1.5,
            opacity: 0.8,
            curveness: 0.2
          }
        },
        data: data.map((item) => ({
          fromName: item.fromName,
          toName: item.toName,
          coords: item.coords
        }))
      },
      {
        type: 'effectScatter',
        coordinateSystem: 'geo',
        zlevel: 2,
        rippleEffect: {
          brushType: 'stroke',
          scale: 5,
          period: 4
        },
        label: {
          show: false
        },
        symbolSize: function (val) {
          return 8 + Math.random() * 5
        },
        itemStyle: {
          color: function (params) {
            return nodes.find((node) => node.name === params.name).color
          },
          shadowBlur: 10,
          shadowColor: '#05C3F9'
        },
        data: nodes
      }
    ]
  }

  myChart.setOption(option)

  window.addEventListener('resize', () => {
    myChart.resize()
  })
}
</script>

<style lang="scss" scoped>
.container {
  width: 100%;
  height: 100vh;
}
</style>

