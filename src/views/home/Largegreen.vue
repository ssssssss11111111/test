<template>
  <div style="display: flex">
    <el-cascader-panel 
      style="width: fit-content" 
      :options="options" 
      @change="handleSelectionChange"
    />
    <div style="margin-left: 20px; padding: 20px;" v-if="selectedContent">
      <div>{{selectedContent  }}</div>
      <h3>{{ selectedContent.title }}</h3>
      <p>{{ selectedContent.description }}</p>
      <!-- 添加一致性表格 -->
      <el-table 
        v-if="selectedContent.tableData" 
        :data="selectedContent.tableData" 
        style="width: 100%; margin-top: 20px;"
        border
      >
        <el-table-column
          v-for="column in selectedContent.tableColumns"
          :key="column.prop"
          :prop="column.prop"
          :label="column.label"
          :width="column.width"
        />
      </el-table>
      <!-- 为一致性添加按钮 -->
      <div v-if="selectedContent.value === 'consistency'" style="margin-top: 20px;">
        <el-button type="primary" @click="handleConsistencyAction">
          了解更多一致性原则
        </el-button>
        <div>dddd</div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const options = [
  {
    value: 'guide',
    label: 'Guide',
    children: [
      {
        value: 'disciplines',
        label: 'Disciplines',
        children: [
          { value: 'consistency', label: 'Consistency' },
          { value: 'feedback', label: 'Feedback' },
        ],
      },
    ],
  },
  {
    value: 'component',
    label: 'Component',
    children: [
      {
        value: 'basic',
        label: 'Basic',
        children: [
          { value: 'button', label: 'Button' },
          { value: 'input', label: 'Input' },
        ],
      },
    ],
  },
]

// 定义各节点对应的内容映射
const contentMap = {
  // Guide -> Disciplines 子节点内容
  'consistency': {
    value: 'consistency',
    title: '一致性(Consistency)',
    description: '一致性是指在设计和开发过程中保持统一的体验标准。这包括颜色、字体、间距、交互方式等方面的一致性，能够降低用户的学习成本，提升产品的专业性。',
    tableData: [
      { aspect: '颜色', description: '使用统一的色彩体系，主色、辅色、中性色保持一致' },
      { aspect: '字体', description: '标题、正文、提示文字使用统一的字体大小和行高' },
      { aspect: '间距', description: '组件间保持统一的间距标准，如8px的倍数关系' },
      { aspect: '交互', description: '相同操作应有相同的反馈效果和动效' }
    ],
    tableColumns: [
      { prop: 'aspect', label: '一致性方面', width: 120 },
      { prop: 'description', label: '说明', width: '' }
    ]
  },
  'feedback': {
    value: 'feedback',
    title: '反馈(Feedback)',
    description: '反馈是用户体验中的重要环节。当用户进行操作时，系统应提供及时明确的反馈，让用户了解操作的结果。反馈可以是视觉变化、动画效果或文字提示等。'
  },
  // Component -> Basic 子节点内容
  'button': {
    value: 'button',
    title: '按钮(Button)',
    description: '按钮是界面中最常用的交互元素之一，用于触发各种操作。按钮有不同的类型、状态和样式，如主要按钮、次要按钮、禁用状态等，需要根据具体场景选择合适的按钮类型。'
  },
  'input': {
    value: 'input',
    title: '输入框(Input)',
    description: '输入框允许用户输入和编辑文本内容。根据不同需求，输入框可以是单行、多行、密码输入等类型。在设计时需要考虑输入验证、错误提示和用户体验等因素。'
  }
}

const selectedContent = ref<any>(null)

const handleSelectionChange = (value: string[]) => {
  if (value && value.length > 0) {
    const lastValue = value[value.length - 1]
    console.log("last",lastValue)
    // 从内容映射中获取对应的详细内容
    selectedContent.value = contentMap[lastValue]
  } else {
    selectedContent.value = null
  }
}

// 为一致性添加的按钮点击事件
const handleConsistencyAction = () => {
  alert('您点击了"了解更多一致性原则"按钮！')
  // 这里可以添加实际的业务逻辑，比如跳转到详细页面或显示更多信息
}
</script>