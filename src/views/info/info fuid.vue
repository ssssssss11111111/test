<template>
  <div class="container">
    <!-- 左侧树结构 -->
    <div class="left-panel">
      <el-tree
        style="max-width: 600px"
        :data="data"
        :props="defaultProps"
        @node-click="handleNodeClick"
      />
    </div>
    
    <!-- 右侧弹出内容面板 -->
    <div v-if="showRightPanel" class="right-panel">
      <div class="panel-header">
        <h3>{{ selectedNode.label }}</h3>
        <el-button @click="closeRightPanel" type="primary" link>关闭</el-button>
      </div>
      <div class="panel-content">
        <p><strong>部门ID:</strong> {{ selectedNode.id }}</p>
        <p><strong>部门名称:</strong> {{ selectedNode.label }}</p>
        <!-- 可以在这里添加更多详细信息 -->
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getdepartmentlist } from '@/api/home'

const data = ref([])
const showRightPanel = ref(false)
const selectedNode = ref({})

const defaultProps = {
  children: 'children',
  label: 'label',
}

// 处理节点点击事件
const handleNodeClick = (nodeData) => {
  console.log(nodeData)
  
  // 判断是否为第一层节点
  const isFirstLevel = data.value.some(item => item.id === nodeData.id)
  
  if (isFirstLevel) {
    // 设置选中节点数据并显示右侧面板
    selectedNode.value = nodeData
    showRightPanel.value = true
  }
}

// 关闭右侧面板
const closeRightPanel = () => {
  showRightPanel.value = false
}

onMounted(() => {
  getinfo()
})

function getinfo() {
  getdepartmentlist()
    .then(res => {
      console.log("res.dakk", res.data.data)
      if (res.data.data) {
        // 创建一个产品类根节点，将所有部门数据作为其子节点
        const productRoot = {
          label: '项目库',
          id: 'product_root',
          children: transformToTreeData(res.data.data)
        }
        data.value = [productRoot] // 将产品类根节点作为树的顶层
      }
    })
}

function transformToTreeData(apiData) {
  const result = [];
  for (let i = 0; i < apiData.length; i++) {
    const item = apiData[i];

    const treeNode = {
      label: item.name || '未知部门',
      id: item.id
    };
    
    if (item.children && item.children.length > 0) {
      treeNode.children = transformToTreeData(item.children);
    } else {
      treeNode.children = undefined;
    }
    
    result.push(treeNode);
    console.log("result", result)
  }
  
  return result;
}
</script>

<style scoped>
.container {
  display: flex;
  height: 100%;
}

.left-panel {
  flex: 1;
  padding: 20px;
}

.right-panel {
  width: 400px;
  border-left: 1px solid #ebeef5;
  background-color: #fff;
  box-shadow: -2px 0 8px rgba(0, 0, 0, 0.1);
  padding: 20px;
  transition: all 0.3s ease;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #eee;
  padding-bottom: 15px;
  margin-bottom: 20px;
}

.panel-content p {
  margin: 10px 0;
}
</style>