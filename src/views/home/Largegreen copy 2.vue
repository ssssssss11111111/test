<template>
  <div style="display: flex">
    <el-cascader-panel 
      style="width: fit-content" 
      :options="options" 
      @change="handleSelectionChange"
      @expand-change="hand"
    />
    <div style="margin-left: 20px; padding: 20px;">
      <!-- 动态显示选中项的相关内容 -->
      <div v-if="selectedContent">
        <!-- 根据不同选项显示不同按钮 -->
        <div v-if="selectedContent.buttons && selectedContent.buttons.length > 0">
          <button 
            v-for="(btn, index) in selectedContent.buttons" 
            :key="index"
            @click="btn.handler"
            style="margin-right: 10px;"
          >
            {{ btn.label }}
          </button>
        </div>
        <div v-else>
          <button @click="handleDefault">默认操作</button>
        </div>
        
        <h3>{{ selectedContent.title }}</h3>
        <p>{{ selectedContent.description }}</p>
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
          {
            value: 'consistency',
            label: 'Consistency',
          },
          {
            value: 'feedback',
            label: 'Feedback',
          },
          {
            value: 'efficiency',
            label: 'Efficiency',
          },
          {
            value: 'controllability',
            label: 'Controllability',
          },
        ],
      },
      {
        value: 'navigation',
        label: 'Navigation',
        children: [
          {
            value: 'side nav',
            label: 'Side Navigation',
          },
          {
            value: 'top nav',
            label: 'Top Navigation',
          },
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
          {
            value: 'layout',
            label: 'Layout',
          },
          {
            value: 'color',
            label: 'Color',
          },
          {
            value: 'typography',
            label: 'Typography',
          },
          {
            value: 'icon',
            label: 'Icon',
          },
          {
            value: 'button',
            label: 'Button',
          },
        ],
      },
      {
        value: 'form',
        label: 'Form',
        children: [
          {
            value: 'radio',
            label: 'Radio',
          },
          {
            value: 'checkbox',
            label: 'Checkbox',
          },
          {
            value: 'input',
            label: 'Input',
          },
          {
            value: 'input-number',
            label: 'InputNumber',
          },
          {
            value: 'select',
            label: 'Select',
          },
          {
            value: 'cascader',
            label: 'Cascader',
          },
          {
            value: 'switch',
            label: 'Switch',
          },
          {
            value: 'slider',
            label: 'Slider',
          },
          {
            value: 'time-picker',
            label: 'TimePicker',
          },
          {
            value: 'date-picker',
            label: 'DatePicker',
          },
          {
            value: 'datetime-picker',
            label: 'DateTimePicker',
          },
          {
            value: 'upload',
            label: 'Upload',
          },
          {
            value: 'rate',
            label: 'Rate',
          },
          {
            value: 'form',
            label: 'Form',
          },
        ],
      },
      {
        value: 'data',
        label: 'Data',
        children: [
          {
            value: 'table',
            label: 'Table',
          },
          {
            value: 'tag',
            label: 'Tag',
          },
          {
            value: 'progress',
            label: 'Progress',
          },
          {
            value: 'tree',
            label: 'Tree',
          },
          {
            value: 'pagination',
            label: 'Pagination',
          },
          {
            value: 'badge',
            label: 'Badge',
          },
        ],
      },
      {
        value: 'notice',
        label: 'Notice',
        children: [
          {
            value: 'alert',
            label: 'Alert',
          },
          {
            value: 'loading',
            label: 'Loading',
          },
          {
            value: 'message',
            label: 'Message',
          },
          {
            value: 'message-box',
            label: 'MessageBox',
          },
          {
            value: 'notification',
            label: 'Notification',
          },
        ],
      },
      {
        value: 'navigation',
        label: 'Navigation',
        children: [
          {
            value: 'menu',
            label: 'Menu',
          },
          {
            value: 'tabs',
            label: 'Tabs',
          },
          {
            value: 'breadcrumb',
            label: 'Breadcrumb',
          },
          {
            value: 'dropdown',
            label: 'Dropdown',
          },
          {
            value: 'steps',
            label: 'Steps',
          },
        ],
      },
      {
        value: 'others',
        label: 'Others',
        children: [
          {
            value: 'dialog',
            label: 'Dialog',
          },
          {
            value: 'tooltip',
            label: 'Tooltip',
          },
          {
            value: 'popover',
            label: 'Popover',
          },
          {
            value: 'card',
            label: 'Card',
          },
          {
            value: 'carousel',
            label: 'Carousel',
          },
          {
            value: 'collapse',
            label: 'Collapse',
          },
        ],
      },
    ],
  },
]

const selectedContent = ref<any>(null)

// 处理展开变化事件
function hand(value: any[]){
  console.log("value", value)
  selectedContent.value = false
}

// 定义不同类型的操作按钮
const getButtonsByType = (type: string, subtype: string, item: string) => {
  // 组件类型按钮
  if (type === 'component') {
    switch (item) {
      case 'button':
        return [
          { label: '查看样式', handler: () => console.log('查看按钮样式') },
          { label: '编辑属性', handler: () => console.log('编辑按钮属性') },
          { label: '复制代码', handler: () => console.log('复制按钮代码') }
        ]
      case 'input':
        return [
          { label: '验证输入', handler: () => console.log('验证输入组件') },
          { label: '设置校验', handler: () => console.log('设置输入校验规则') }
        ]
      case 'table':
        return [
          { label: '导出数据', handler: () => console.log('导出表格数据') },
          { label: '刷新表格', handler: () => console.log('刷新表格') },
          { label: '添加行', handler: () => console.log('添加新行') }
        ]
      case 'form':
        return [
          { label: '提交表单', handler: () => console.log('提交表单') },
          { label: '重置表单', handler: () => console.log('重置表单') }
        ]
      default:
        return [
          { label: '预览组件', handler: () => console.log(`预览${item}组件`) },
          { label: '查看文档', handler: () => console.log(`查看${item}文档`) }
        ]
    }
  }
  
  // 指南类型按钮
  else if (type === 'guide') {
    switch (item) {
      case 'consistency':
        return [
          { label: '设计原则', handler: () => console.log('查看一致性设计原则') },
          { label: '案例分析', handler: () => console.log('查看一致性案例') }
        ]
      case 'feedback':
        return [
          { label: '反馈机制', handler: () => console.log('查看反馈机制') },
          { label: '最佳实践', handler: () => console.log('查看反馈最佳实践') }
        ]
      default:
        return [
          { label: '阅读指南', handler: () => console.log(`阅读${item}指南`) },
          { label: '下载文档', handler: () => console.log(`下载${item}文档`) }
        ]
    }
  }
  
  // 默认按钮
  else {
    return [
      { label: '查看详情', handler: () => console.log(`查看${item}详情`) },
      { label: '默认操作', handler: () => console.log(`对${item}执行默认操作`) }
    ]
  }
}

// 处理选择变更事件
const handleSelectionChange = (value: string[]) => {
  console.log("sddd", value)
  // 根据选中的值设置右侧显示的内容
  if (value && value.length > 0) {
    const lastValue = value[value.length - 1]
    const firstLevel = value[0]
    const secondLevel = value.length > 1 ? value[1] : ''
    
    selectedContent.value = {
      title: `关于 ${lastValue} 的内容`,
      description: `这是 ${lastValue} 的详细说明内容...`,
      type: firstLevel,
      subtype: secondLevel,
      item: lastValue,
      buttons: getButtonsByType(firstLevel, secondLevel, lastValue)
    }
  } else {
    selectedContent.value = null
  }
}

// 默认操作处理函数
function handleDefault() {
  console.log('默认操作')
}
</script>