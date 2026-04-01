<template>
  <el-button link type="primary" size="small" @click="handleClick">
    新增
  </el-button>
  <el-table :data="tableData" style="width: 100%;">
    <el-table-column fixed prop="index" label="序号" width="150" />
    <el-table-column prop="classname" label="分类名称" width="120">
      <template #default="scope">
        <span style="color: #409eff; cursor: pointer;" @click="handleCellClick(scope.row)">
          {{ scope.row.classname }}
        </span>
      </template>
    </el-table-column>

    <el-table-column fixed="right" label="操作" min-width="120">
      <template #default="scope">
        <el-button link type="primary" size="small" @click="editor(scope.row)"> 编辑</el-button>
        <el-button link type="primary" size="small" @click="delet(scope.row.id)">删除</el-button>
      </template>
    </el-table-column>
  </el-table>

  <el-dialog v-model="dialogVisible" :title="dialogTitle" width="500" :before-close="handleClose">
    <div class="class1">
      <div>名字</div>
      <div>
        <el-input v-model="input" style="width: 240px" placeholder="Please input" />
      </div>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogVisible = false">Cancel</el-button>
        <el-button type="primary" @click="Confirm()">
          Confirm
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { classcheck, classadd, classdele } from '@/api/home'
import { useRoute, useRouter } from 'vue-router';
const router = useRouter();
const route = useRoute();
const tableData = ref([])

const dialogVisible = ref(false)
const input = ref('')
const currentId = ref(null) // 用于跟踪当前编辑项的ID

const dialogTitle = computed(() => {
  return currentId.value ? '编辑分类' : '新增分类'
})

const handleClose = () => {
  dialogVisible.value = false
}

onMounted(() => {
  classinfo()
})

function classinfo() {
  classcheck()
    .then(res => {
      console.log("re.data", res.data.data)
      let data = res.data.data
      // 为每条数据添加序号
      data = data.map((item, index) => {
        return {
          ...item,
          index: index + 1  // 序号从1开始
        }
      })
      tableData.value = data
    })
}

function handleClick() {
  currentId.value = null
  input.value = ""
  dialogVisible.value = true
}

function Confirm() {
  let obj = {
    classname: input.value
  }

  // 如果是编辑模式，添加ID
  if (currentId.value) {
    obj.id = currentId.value
  }

  classadd(obj)
    .then(res => {
      classinfo()
    })

  dialogVisible.value = false
}

// 修改编辑函数，接收整行数据
function editor(row) {
  currentId.value = row.id
  input.value = row.classname
  dialogVisible.value = true
}

function delet(id) {

  classdele(id)
    .then(res => {
      classinfo()
    })
}


function handleCellClick(row) {
  router.push("/home/zixin?id=" + row.id);
}
</script>

<style>
.class1 {
  display: flex;
  flex: 1;
  gap: 10px
}
</style>