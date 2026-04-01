<template>
    <div><el-button @click="button()">新增</el-button>
        <el-button @click="batchDelete()" type="danger" :disabled="multipleSelection.length === 0">
            批量删除
        </el-button></div>
    <el-table :data="tableData" style="width: 100%"    @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="55" />
        <el-table-column fixed prop="id" label="id" width="150" />
        <el-table-column prop="classname" label="类别子名称" width="120" />
        <el-table-column prop="price" label="price" width="120" />
        <el-table-column prop="status" label="状态" width="120">
      <template #default="scope">
        <el-tag :type="scope.row.status === 1 ? 'success' : 'danger'">
          {{ scope.row.status === 1 ? '启用' : '禁用' }}
        </el-tag>
      </template>
    </el-table-column>
        <el-table-column prop="count" label="count" width="120" />

        <el-table-column fixed="right" label="操作" min-width="120">
            <template #default="scope">
                <el-button link type="primary" size="small" @click="delet(scope.row.id)">
                    dele
                </el-button>
                <el-button link type="primary" size="small" @click="editor(scope.row)">Edit</el-button>
            </template>
        </el-table-column>
    </el-table>
    <el-dialog v-model="centerDialogVisible" title="Warning" width="500" center>
        <div class="class1">
            <div>
                名字
            </div>
            <div>
                <el-input v-model="input" style="width: 240px" placeholder="Please input" />
            </div>
        </div>

        <div class="class1" style="margin-top: 20px;">
            <div>
                状态
            </div>
            <div>
                <el-select v-model="selectedStatus" placeholder="请选择状态" style="width: 240px">
                    <el-option label="启用" :value="1"></el-option>
                    <el-option label="禁用" :value="0"></el-option>
                </el-select>
            </div>
        </div>
        <div class="class1" style="margin-top: 20px;">
            <div>
                价格
            </div>
            <div>
                <el-input-number v-model="price" :min="0" :step="0.01" style="width: 240px" />
            </div>
        </div>

        <div class="class1" style="margin-top: 20px;">
            <div>
                数量
            </div>
            <div>
                <el-input-number v-model="quantity" :min="0" style="width: 240px" />
            </div>
        </div>

        <!-- <div class="class1" style="margin-top: 20px;">
            <div>
                分类
            </div>
            <div>
                <el-select v-model="value" placeholder="请选择分类" style="width: 240px">
                    {{ options }}
                    <el-option v-for="item in options" :key="item.classid" :label="item.classname" :value="item.classid">
                    </el-option>
                </el-select>
            </div>
        </div> -->

        <template #footer>
            <div class="dialog-footer">
                <el-button @click="centerDialogVisible = false">Cancel</el-button>
                <el-button type="primary" @click="Confirm()">
                    Confirm
                </el-button>
            </div>
        </template>
    </el-dialog>

</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue';
import { classzhuid, classzidele, classaddzi,classalldele } from '@/api/home'
import { useRoute, useRouter } from 'vue-router';
import { ElMessage } from 'element-plus'
const router = useRouter();
const route = useRoute();
const tableData = ref([])
const input = ref('')
const centerDialogVisible = ref(false)
const options = ref([]) // 初始化为空数组
const value = ref("") // 初始化为空数组
const selectedStatus = ref(1)
let form = reactive({
    id: 0
})
const currentId = ref(null) // 用于跟踪当前编辑项的ID
const price = ref(0)
const quantity = ref(0)
onMounted(() => {
    const routeId = parseInt(route.query.id) || 0;
    form.id = routeId
    classinfo(routeId)
});
function button() {
    currentId.value = null
    centerDialogVisible.value = true
}
function classinfo(id) {

    classzhuid(id)
        .then(res => {
            tableData.value = []
            let data = res.data.data
console.log ("data",data)
         if(data.length==null||data.length==0){
            tableData.value=[]
          
         }
         else{
            for (let i = 0; i < data.length; i++) {
                tableData.value.push(data[i])
            }
         }
           
            options.value = tableData.value
        }
        )
}

function editor(row) {
    console.log("row", row)
    currentId.value = row.id
    input.value = row.classname
    value.value = row.classid
    // 修复状态设置逻辑
    selectedStatus.value = (row.status === 0 || row.status === 1) ? row.status : 1
    price.value = row.price || 0
    quantity.value = row.quantity || 0
    centerDialogVisible.value = true
}


function delet(id) {
    classzidele(id)
        .then(res => {
            classinfo(form.id)
        })
}


function Confirm() {
    let obj = {
        classname: input.value,
        classid: form.id,
        status: selectedStatus.value,
        price: price.value,
        count: quantity.value
    }
    if (currentId.value) {
        obj.id = currentId.value
    }
    console.log("obj",obj)
    classaddzi(obj)
        .then(res => {
            classinfo(form.id)
        })
    centerDialogVisible.value = false
}
// 添加多选数据存储
const multipleSelection = ref([])

// 添加处理选择变化的方法
function handleSelectionChange(val) {
    multipleSelection.value = val
}
// 添加批量删除方法
function batchDelete() {
    if (multipleSelection.value.length === 0) {
        return
    }
    
    // 获取要删除的ID数组
    const idsToDelete = multipleSelection.value.map(item => item.id)
    console.log("ids to delete:", idsToDelete)

    classalldele(idsToDelete)
        .then(res => {
            console.log("delete response:", res);
            classinfo(form.id)
        
        })
        
}
</script>
<style>
.class1 {
    display: flex;
    flex: 1;
    gap: 10px
}
</style>