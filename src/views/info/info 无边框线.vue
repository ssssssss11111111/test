<template>
     <!-- 表格 -->
     <div style="background-color: black;">
      <div class="toptime">
      <div class="bodtime">
        <div class="table-wrapper">
          <el-table :data="tableData"   style="width: 100%;" :border="false" :fit="true"
          :header-cell-style="{ background: '#505050', color: '#FFFFFF' }"
            :cell-style="{ borderBottom: '1px solid #505050', color: '#FFFFFF' }">
            <el-table-column prop="date" label="观测序号" width="90" align="center" />
            <el-table-column prop="name" label="目标类型" width="90" align="center" />
            <el-table-column prop="date" label="开始时间" width="90" align="center" />
            <el-table-column prop="name" label="结束时间" width="90" align="center" />
          </el-table>
        </div>
      </div>
    </div> 
     </div>
  
  </template>
  
  <script setup>
 const tableData = [
  {
    date: '2016-05-03',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-02',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-04',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-01',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
]
  </script>

  <style scoped>
.table-wrapper {
  width: 90%;
  overflow-x: auto;
  margin-bottom: 20px;
  margin-left: 20px;
  /* 添加背景色 */
  background-color: #505050;
}
.table-image {
    max-width: 100px;
    max-height: 50px;
    display: block;
    margin: 0 auto;
}
/* 在现有样式基础上添加以下内容 */
:deep(.el-table) {
  background-color: #505050;
}

/* 或者更具体地针对表格主体区域 */
:deep(.el-table__body-wrapper) {
  background-color: #505050;
}
/* 表格样式调整 */
:deep(.el-table__inner-wrapper::before),
:deep(.el-table--border::after),
:deep(.el-table--border),
:deep(.el-table__border-left-patch),
:deep(.el-table__border-right-patch) {
    display: none;
}

:deep(.el-table__row td) {
    background-color: #505050 !important;
}

:deep(.el-table__body-wrapper td) {
    border: none !important;
}

/* 如果需要加强表头底部边框 */
:deep(.el-table__header-wrapper th) {
    /* border-right: 1px solid black !important; */
    border: none !important;
}

/* 空数据状态样式 */
:deep(.el-table__empty-block) {
    background-color: #505050 !important;
}

:deep(.el-table__empty-text) {
    color: #FFFFFF;
    line-height: 40px;
}
 
</style>