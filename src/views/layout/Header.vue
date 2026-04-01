<!-- src/views/layout/Header.vue -->
<template>
  <div style="display: flex;justify-content: space-between;">
    <div style="display: flex;">
    <div>
      <a style="cursor: pointer;" @click="handleOpen()">
        <svg class="icon svg-icon" aria-hidden="true">
          <use xlink:href="#icon-yingyong2"></use>
        </svg>
      </a>
    </div>

    <div>
      <el-breadcrumb separator="/" class="breadcrumb">
        <el-breadcrumb-item v-for="(item, index) in breadcrumbList" :key="index">
          {{ item.title }}
        </el-breadcrumb-item>
      </el-breadcrumb>
    </div>
  </div>
  <div>
 <el-button @click="back">退出登录</el-button>
  </div>
  </div>

</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute,useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter();

const breadcrumbList = ref([])
const isAsideVisible = ref(true) // 控制侧边栏显示状态

// 根据当前路由生成面包屑
const generateBreadcrumb = () => {
  const matched = []
  console.log("route", route.matched)
  for (const men of route.matched) {
    if (men.name == undefined) {
      break
    }
    matched.push({
      title: men.name
    })
  }
  
  breadcrumbList.value = matched
  console.log("matched", matched)
}

// 初始化并监听路由变化
generateBreadcrumb()
watch(() => route.path, () => {
  console.log("route.path", route)
  generateBreadcrumb()
})

const emit = defineEmits(['configSubmitted', 'updateCollapse'])
 

const isCollapse = ref(false)

// 处理展开/折叠事件并发送给父组件
function handleOpen() {
  isCollapse.value = !isCollapse.value
  emit('configSubmitted',   isCollapse.value)
}
function back(){
  router.push("/");
}
</script>

<style scoped>
.breadcrumb {
  margin-left: 20px;
  line-height: 50px;
  color: black
}

.icon {
  width: 1em;
  height: 1em;
  vertical-align: -0.1em;
  fill: currentColor;
  overflow: hidden;
  color: #000000;
}

.svg-icon {
  width: 20px;
  height: 20px;
}
</style>