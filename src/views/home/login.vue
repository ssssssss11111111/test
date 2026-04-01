<template>
  <el-button link type="primary" size="small" @click="handleClick">
    新增
  </el-button>
  <el-table :data="tableData" style="width: 100%;">
    <el-table-column fixed prop="index" label="序号" width="150" />
    <el-table-column prop="classname" label="分类子名称" width="120" />
    <el-table-column prop="classid" label="分类名称" width="120">
  <template #default="scope">
    {{ check(scope.row.classid) }}
  </template>
</el-table-column>
    <el-table-column prop="status" label="状态" width="120">
      <template #default="scope">
        <el-tag :type="scope.row.status === 1 ? 'success' : 'danger'">
          {{ scope.row.status === 1 ? '启用' : '禁用' }}
        </el-tag>
      </template>
    </el-table-column>
    <el-table-column prop="price" label="价格" width="120" />
    <el-table-column prop="count" label="数量" width="120" />
    <el-table-column fixed="right" label="操作" min-width="120">
      <template #default="scope">
        <el-button link type="primary" size="small" @click="editor(scope.row)"> 编辑</el-button>
        <el-button link type="primary" size="small" @click="delet(scope.row.id)">删除</el-button>
      </template>
    </el-table-column>
         <!-- 图例列 - 显示图片 -->
         <el-table-column property="imageUrl" label="图例" width="150" align="center">
        <template #default="scope">
          <template v-if="scope.row.imageUrl">
            <img :src="scope.row.imageUrl" alt="" class="table-image">
          </template>
          <template v-else-if="isImageFile(scope.row.fileName)">
            <img :src="scope.row.fileUrl" alt="" class="table-image">
          </template>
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
    
    <!-- 修改下拉框绑定的数据源 -->
    <div class="class1" style="margin-top: 20px;">
      <div>分类</div>
      <div>
        
        <el-select v-model="selectedCategory" placeholder="请选择分类" style="width: 240px">
          <el-option
            v-for="item in categoryOptions"
            :key="item.id"
            :label="item.classname"
            :value="item.id">
          </el-option>
        </el-select>
      </div>
    </div>

    <!-- 添加状态选择 -->
    <div class="class1" style="margin-top: 20px;">
      <div>状态</div>
      <div>
        <el-select v-model="selectedStatus" placeholder="请选择状态" style="width: 240px">
          <el-option label="启用" :value="1"></el-option>
          <el-option label="禁用" :value="0"></el-option>
        </el-select>
      </div>
    </div>

    <!-- 添加价格输入 -->
    <div class="class1" style="margin-top: 20px;">
      <div>价格</div>
      <div>
        <el-input-number v-model="price" :min="0" :step="0.01" style="width: 240px" />
      </div>
    </div>

    <!-- 添加数量输入 -->
    <div class="class1" style="margin-top: 20px;">
      <div>数量</div>
      <div>
        <el-input-number v-model="quantity" :min="0" style="width: 240px" />
      </div>
    </div>
    <el-form ref="formRef" :model="formData" label-width="80px">
      <el-form-item label="图例">
        <el-upload 
          class="upload-demo" 
          ref="uploadRef" 
          :action="action" 
          list-type="picture-card" 
          is-hidden="false"
          multiple :limit="1" 
          :http-request="httpRequest" 
          :on-exceed="handleExceed" 
          drag 
          :file-list="fileList"
          accept="image/*" 
          @preview="previewPicture" 
          @remove="handleRemove">
          <span>+</span>
        </el-upload>
        <el-dialog v-model="dialogVisible1" width="30%">
          <el-image :src="formData.images" alt="Preview Image" width="100%" />
        </el-dialog>
      </el-form-item>

      <!-- 新增文件上传区域 -->
      <el-form-item label="文件上传">
        <el-upload
          class="file-upload"
          ref="fileUploadRef"
          :http-request="handleFileUpload"
          :on-exceed="handleFileExceed"
          :before-upload="beforeFileUpload"
          :file-list="fileListData"
          :limit="1"
          accept=".pdf,.doc,.docx,.txt,.xls,.xlsx"> <!-- 根据需要调整接受的文件类型 -->
          <template #trigger>
            <el-button type="primary">选择文件</el-button>
          </template>
          <template #tip>
            <div class="el-upload__tip">只能上传一个文件，支持PDF、DOC、XLS等格式</div>
          </template>
        </el-upload>
      </el-form-item>
    </el-form>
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
import { classcheckzi, classaddzi, classcheck, classcheckid, classzidele , imagetest, getimageListcheck,downFileUrl } from '@/api/home'

const tableData = ref([])

const dialogVisible = ref(false)
const input = ref('')
const currentId = ref(null) // 用于跟踪当前编辑项的ID

// 新增的状态、价格和数量相关变量
const selectedStatus = ref(1)
const price = ref(0)
const quantity = ref(0)

const dialogTitle = computed(() => {
  return currentId.value ? '编辑分类' : '新增分类'
})

const formData = ref({
  id: 0,
  status: 0,
  type: 1,
  name: "",
  url: "",
  images: ""
})

const formRef = ref(null)

const allowedImageFormat = ["JPG", "JPEG", "PNG", "GIF", "BMP", "TIFF", "AVIF", "ICO", "SVG"];
const allowedFileFormat = [".pdf", ".doc", ".docx", ".txt", ".xls", ".xlsx"]; // 允许的文件格式

const handleExceed = (files, fileList) => {
  ElMessage.warning(`只能上传一张图片，如需更换请先删除当前图片`);
};
const handleClose = () => {
  dialogVisible.value = false
}

onMounted(() => {
  classinfo()
  classziinfo()
})
 
// 修改下拉框相关变量
const selectedCategory = ref('')
const categoryOptions = ref([]) // 初始化为空数组



function classziinfo() {
  classcheckzi()
    .then(res => {
      console.log("re.data", res.data.data)
      let data = res.data.data
      // 同步处理数据，添加序号
      tableData.value = data.map((item, index) => {
        return {
          ...item,
          index: index + 1
        }
      })
      console.log("tableData.value", tableData.value)
    })
}

const categoryMap = ref(new Map())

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
      
      // 将查询结果同时设置为下拉框选项
      categoryOptions.value = res.data.data
      
      // 构建ID到名称的映射，供check函数使用
      categoryMap.value.clear()
      res.data.data.forEach(item => {
        categoryMap.value.set(item.id, item.classname)
      })
    })
}

// 修改check函数为同步查找
function check(id) {
  return categoryMap.value.get(id) || ''
}
function handleClick() {
  currentId.value = null
  input.value = ""
  selectedCategory.value = "" // 清空下拉框选择
  // 重置新增的字段
  selectedStatus.value = 1
  price.value = 0
  quantity.value = 0
  dialogVisible.value = true
}

function Confirm() {
  let obj = {
    classname: input.value,
    classid: selectedCategory.value,
    status: selectedStatus.value,
    price: price.value, 
    count: quantity.value
  }
  console.log("obj34 ",obj )
  // 如果是编辑模式，添加ID
  if (currentId.value) {
    obj.id = currentId.value
  }
  
  classaddzi(obj)
    .then(res => {
      classziinfo()
    })

  dialogVisible.value = false
}

// 修改编辑函数，接收整行数据
function editor(row) {
  currentId.value = row.id
  input.value = row.classname
  selectedCategory.value = row.classid // 设置下拉框的值
  // 设置新增的字段
  selectedStatus.value = row.status || 1
  price.value = row.price || 0
  quantity.value = row.quantity || 0
  dialogVisible.value = true
}

function delet(id){
  classzidele(id)
    .then(res => {
      classziinfo()
    })
}


const visible = ref(false);
const dialogVisible1 = ref(false);
const fileList = ref([]);
const fileListData = ref([]); // 用于文件上传列表
const uploadRef = ref();
const fileUploadRef = ref(); // 新增文件上传ref
const action = ref('');
 


// 图片上传
const httpRequest = (files) => {
  console.log("files", files.file)
  imagetest(files.file,1)
    .then((res) => {
      images()
    })
    .catch((error) => {
      console.error("图片上传失败:", error);
    });
};

// 文件上传 - 调用相同接口
const handleFileUpload = (options) => {
  const file = options.file;
  
  // 验证文件格式
  const fileName = file.name.toLowerCase();
  const isValidFormat = allowedFileFormat.some(format => fileName.endsWith(format));
  
  if (!isValidFormat) {
    ElMessage.error(`不支持的文件格式，请上传 ${allowedFileFormat.join(', ')} 格式的文件`);
    return false;
  }
  
  // 调用相同接口上传文件
  imagetest(file,1)
    .then((res) => {
      ElMessage.success('文件上传成功');
      images(); // 刷新数据
    })
    .catch((error) => {
      console.error("文件上传失败:", error);
      ElMessage.error('文件上传失败');
    });
};

const handleFileExceed = () => {
  ElMessage.warning(`只能上传一个文件，如需更换请先删除当前文件`);
};

const beforeFileUpload = (file) => {
  // 可以在这里添加文件大小限制等验证
  const maxSize = 10 * 1024 * 1024; // 10MB
  if (file.size > maxSize) {
    ElMessage.error('文件大小不能超过10MB');
    return false;
  }
  return true;
};

const previewPicture = (file) => {
  dialogVisible1.value = true;
  formData.value.images = file.url;
};

const handleRemove = () => {
  formData.value.images = '';
  fileList.value = [];
  cancelUpload();
  ElMessage({
    message: '图片已移除',
    type: 'info'
  });
};

const cancelUpload = () => {
  if (uploadRef.value) {
    uploadRef.value.clearFiles();
  }
  fileList.value = [];
};

// 判断是否为图片文件
const isImageFile = (fileName) => {
  if (!fileName) return false;
  const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.tiff', '.svg'];
  const lowerFileName = fileName.toLowerCase();
  return imageExtensions.some(ext => lowerFileName.endsWith(ext));
};

// 获取文件图标
const getFileIcon = (fileName) => {
  if (!fileName) return 'el-icon-document';
  
  const lowerFileName = fileName.toLowerCase();
  if (lowerFileName.endsWith('.pdf')) return 'el-icon-document';
  if (lowerFileName.endsWith('.doc') || lowerFileName.endsWith('.docx')) return 'el-icon-document';
  if (lowerFileName.endsWith('.xls') || lowerFileName.endsWith('.xlsx')) return 'el-icon-document';
  if (lowerFileName.endsWith('.txt')) return 'el-icon-document';
  if (lowerFileName.endsWith('.jpg') || lowerFileName.endsWith('.jpeg') || 
      lowerFileName.endsWith('.png') || lowerFileName.endsWith('.gif')) return 'el-icon-picture';
  
  return 'el-icon-document';
};

// 根据文件类型获取图标
const getFileIconByType = (fileType) => {
  if (!fileType) return 'el-icon-document';
  
  const lowerFileType = fileType.toLowerCase();
  if (lowerFileType.includes('pdf')) return 'el-icon-document';
  if (lowerFileType.includes('word') || lowerFileType.includes('doc')) return 'el-icon-document';
  if (lowerFileType.includes('excel') || lowerFileType.includes('sheet')) return 'el-icon-document';
  if (lowerFileType.includes('text')) return 'el-icon-document';
  if (lowerFileType.includes('image')) return 'el-icon-picture';
  
  return 'el-icon-document';
};

onMounted(() => {
 
})

 

 

const fileUrl = ref('')
 
// 从输入框获取URL下载
const handleDownload = async (row) => {
  console.log("row",row)
  
  try {
    await downFileUrl(row.imageUrl)
    console.log('下载开始')
  } catch (error) {
    console.error('下载失败:', error)
    alert('下载失败: ' + error.message)
  }
}

</script>

<style>
.class1 {
  display: flex;
  flex: 1;
  gap: 10px
}

.table-image {
  max-width: 100px;
  max-height: 100px;
  object-fit: cover;
}

</style>