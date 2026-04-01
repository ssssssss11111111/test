<template>
  <!-- 地图容器 -->
  <div class="map-container">
    <!-- 使用ref绑定DOM元素，用于ECharts初始化 -->
    <div ref="mapChart" style="height:100%; width:100%;" />
  </div>
</template>

<script setup>
// 导入ECharts库
import * as echarts from 'echarts'
// 导入Vue响应式API
import { ref, onMounted, onUnmounted } from 'vue'
// 导入中国地图的JSON数据
import china_json from "@/assets/china.json"

// 创建响应式引用，用于存储地图DOM元素
const mapChart = ref(null)
// 存储ECharts实例
let chartInstance = null

// 根据数值获取对应颜色的函数
// 这个函数将数值映射到不同的颜色，用于地图区域着色
function getAreaColorByValue(value) {
  if (value >= 150) {
    return '#c23531' // 红色 - 高数值
  } else if (value >= 120) {
    return '#d48265' // 橙红色
  } else if (value >= 90) {
    return '#91c7ae' // 青色
  } else if (value >= 60) {
    return '#749f83' // 绿色
  } else {
    return '#ca8622' // 黄色 - 低数值
  }
}

// 模拟的省份数据 - 每个省份对应一个数值
// 注意：这里的名称需要与地图数据中的名称匹配
const provinceData = [
  { name: '北京', value: 100 },
  { name: '天津', value: 80 },
  { name: '河北', value: 120 },
  { name: '山西', value: 90 },
  { name: '内蒙古', value: 70 },
  { name: '辽宁', value: 110 },
  { name: '吉林', value: 85 },
  { name: '黑龙江', value: 95 },
  { name: '上海', value: 130 },
  { name: '江苏', value: 150 },
  { name: '浙江', value: 140 },
  { name: '安徽', value: 100 },
  { name: '福建', value: 110 },
  { name: '江西', value: 90 },
  { name: '山东', value: 160 },
  { name: '河南', value: 140 },
  { name: '湖北', value: 120 },
  { name: '湖南', value: 110 },
  { name: '广东', value: 180 },
  { name: '广西', value: 300}, // 注意：这个值较大，会显示为红色
  { name: '海南', value: 75 },
  { name: '重庆', value: 50 },
  { name: '四川', value: 130 },
  { name: '贵州', value: 70 },
  { name: '云南', value: 95 },
  { name: '西藏', value: 60 },
  { name: '陕西', value: 105 },
  { name: '甘肃', value: 80 },
  { name: '青海', value: 48 },
  { name: '宁夏', value: 70 },
  { name: '新疆', value: 200 },
  { name: '香港', value: 90 },
  { name: '澳门', value: 70 },
  { name: '台湾', value: 10 }
]

// 省份名称映射表
// 地图JSON数据中的省份名称可能是完整名称（如"北京市"），
// 而我们提供的数据使用简称（如"北京"），所以需要映射
const nameMapping = {
  '北京市': '北京',
  '天津市': '天津',
  '河北省': '河北',
  '山西省': '山西',
  '内蒙古自治区': '内蒙古',
  '辽宁省': '辽宁',
  '吉林省': '吉林',
  '黑龙江省': '黑龙江',
  '上海市': '上海',
  '江苏省': '江苏',
  '浙江省': '浙江',
  '安徽省': '安徽',
  '福建省': '福建',
  '江西省': '江西',
  '山东省': '山东',
  '河南省': '河南',
  '湖北省': '湖北',
  '湖南省': '湖南',
  '广东省': '广东',
  '广西壮族自治区': '广西',
  '海南省': '海南',
  '重庆市': '重庆',
  '四川省': '四川',
  '贵州省': '贵州',
  '云南省': '云南',
  '西藏自治区': '西藏',
  '陕西省': '陕西',
  '甘肃省': '甘肃',
  '青海省': '青海',
  '宁夏回族自治区': '宁夏',
  '新疆维吾尔自治区': '新疆',
  '香港特别行政区': '香港',
  '澳门特别行政区': '澳门',
  '台湾省': '台湾'
}

// 加载地图数据函数
// 这里使用异步函数，实际上直接返回已导入的JSON
async function loadChinaMap() {
  try {
    return china_json // 返回导入的地图数据
  } catch (error) {
    console.error('加载地图数据失败:', error)
    return null
  }
}

// Vue组件挂载时的生命周期钩子
onMounted(async () => {
  // 组件挂载后初始化地图
  await initMap()
  // 添加窗口大小变化监听器，以便调整地图大小
  window.addEventListener('resize', handleResize)
})

// Vue组件卸载时的生命周期钩子
onUnmounted(() => {
  // 组件卸载时销毁ECharts实例，防止内存泄漏
  if (chartInstance) {
    chartInstance.dispose()
    chartInstance = null
  }
  // 移除窗口大小变化监听器
  window.removeEventListener('resize', handleResize)
})

// 处理窗口大小变化的函数
function handleResize() {
  if (chartInstance) {
    chartInstance.resize() // 调用ECharts的resize方法
  }
}

// 初始化地图的主要函数
async function initMap() {
  // 检查DOM元素是否已准备就绪
  if (!mapChart.value) return
  
  // 加载地图数据
  const mapData = await loadChinaMap()
  if (!mapData) {
    console.error('无法加载地图数据')
    return
  }
  
  // 注册地图到ECharts，名称为'china'
  echarts.registerMap('china', mapData)
  
  // 初始化ECharts实例，绑定到DOM元素
  chartInstance = echarts.init(mapChart.value)
  
  // 创建数据映射对象，便于根据省份名称快速查找数值
  const dataMap = {}
  provinceData.forEach(item => {
    dataMap[item.name] = item.value
  })
  
  // 根据地图数据的特征准备图表数据
  // 遍历地图JSON中的每个省份特征
  const chartData = mapData.features.map(feature => {
    // 获取地图数据中的原始名称
    const originalName = feature.properties.name
    // 通过映射表转换为简称
    const mappedName = nameMapping[originalName] || originalName
    // 查找对应的数值，如果没有则设为0
    const value = dataMap[mappedName] || 0
    
    // 返回格式化后的数据项
    return {
      name: originalName, // 使用地图数据中的原始名称（ECharts需要这个名称来匹配）
      value: value, // 数值
      itemStyle: {
        areaColor: getAreaColorByValue(value), // 根据数值获取颜色
        borderColor: '#fff', // 省份边界颜色
        borderWidth: 1 // 省份边界宽度
      }
    }
  })
  
  // ECharts配置选项
  const option = {
    // ========== 主要修改点：将背景色改为透明 ==========
    backgroundColor: 'transparent', // 将原来的'#f8f9fa'改为'transparent'
    
    // 标题配置
    title: {
      text: '中国地图数据分布', // 标题文本
      left: 'center', // 水平居中
      textStyle: {
        color: 'white', // 标题文字颜色
        fontSize: 18 // 标题字体大小
      }
    },
    
    // 提示框配置
    tooltip: {
      trigger: 'item', // 触发类型为地图区域
      // 自定义提示框内容格式
      formatter: function(params) {
        const originalName = params.name
        const mappedName = nameMapping[originalName] || originalName
        const value = params.value || 0
        
        // 返回HTML格式的提示内容
        return `
          <div style="font-size: 14px; font-weight: bold; margin-bottom: 5px;">
            ${mappedName}
          </div>
          <div style="color: #666;">
            数值: <span style="color: #1890ff; font-weight: bold;">${value}</span>
          </div>
        `
      },
      backgroundColor: 'rgba(255, 255, 255, 0.95)', // 提示框背景色（半透明白色）
      borderColor: '#1890ff', // 提示框边框颜色
      borderWidth: 1, // 提示框边框宽度
      textStyle: {
        color: 'white' // 提示框文字颜色
      },
      // 额外的CSS样式
      extraCssText: 'box-shadow: 0 2px 8px rgba(0,0,0,0.15); border-radius: 4px;'
    },
    
    // 视觉映射组件（图例）
    visualMap: {
      show: true, // 显示视觉映射
      type: 'piecewise', // 分段型视觉映射
      pieces: [ // 定义分段规则
        { min: 150, label: '非常高', color: '#c23531' },
        { min: 120, max: 150, label: '高', color: '#d48265' },
        { min: 90, max: 120, label: '中', color: '#91c7ae' },
        { min: 60, max: 90, label: '低', color: '#749f83' },
        { max: 60, label: '非常低', color: '#ca8622' }
      ],
      left: 'left', // 靠左对齐
      top: 'bottom', // 靠底对齐
      textStyle: {
        color: '#000' // 图例文字颜色
      }
    },
    
    // 系列配置（地图系列）
    series: [
      {
        name: '中国地图', // 系列名称
        type: 'map', // 图表类型为地图
        map: 'china', // 使用注册的'china'地图
        roam: true, // 允许拖拽和缩放
        zoom: 1.2, // 初始缩放级别
        center: [105, 36], // 初始中心点坐标（经度, 纬度）
        
        // 标签配置（省份名称显示）
        label: {
          show: true, // 显示标签
          fontSize: 10, // 标签字体大小
          color: 'white', // 标签颜色
          // 标签格式化函数，显示简化的名称
          formatter: function(params) {
            const originalName = params.name
            const mappedName = nameMapping[originalName] || originalName
            return mappedName
          }
        },
        
        data: chartData, // 地图数据
        
        // 高亮状态下的样式（鼠标悬停时）
        emphasis: {
          itemStyle: {
            areaColor: '#1890ff', // 高亮时区域颜色
            borderColor: '#096dd9', // 高亮时边框颜色
            borderWidth: 2, // 高亮时边框宽度
            shadowColor: 'rgba(0, 0, 0, 0.5)', // 阴影颜色
            shadowBlur: 10 // 阴影模糊程度
          },
          label: {
            show: true, // 高亮时显示标签
            color: '#fff', // 高亮时标签颜色
            fontSize: 12, // 高亮时标签字体大小
            fontWeight: 'bold' // 高亮时标签字体粗细
          }
        },
        
        // 默认样式
        itemStyle: {
          borderColor: '#fff', // 默认边框颜色
          borderWidth: 1 // 默认边框宽度
        },
        
        // 选中状态下的样式
        select: {
          itemStyle: {
            areaColor: '#52c41a' // 选中时区域颜色
          }
        }
      }
    ]
  }
  
  // 将配置应用到ECharts实例
  chartInstance.setOption(option)
  
  // 添加地图点击事件监听
  chartInstance.on('click', function(params) {
    console.log('点击区域:', params)
    // 这里可以添加点击后的处理逻辑，比如跳转到详情页面等
  })
}

// 暴露方法给父组件使用
defineExpose({
  getChartInstance: () => chartInstance // 返回ECharts实例
})
</script>

<style scoped>
/* 地图容器样式 */
.map-container {
  width: 100%;
  height: 100%;
  min-height: 600px; /* 最小高度 */
  position: relative;
  /* ========== 主要修改点：将背景色改为透明 ========== */
  background-color: transparent; /* 将原来的#f8f9fa改为transparent */
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1); /* 容器阴影 */
}

/* 响应式调整 */
@media (max-width: 768px) {
  .map-container {
    min-height: 500px; /* 小屏幕上减小最小高度 */
  }
  
  /* 深度选择器，确保ECharts容器宽度100% */
  :deep(.echarts) {
    width: 100% !important;
  }
}
</style>