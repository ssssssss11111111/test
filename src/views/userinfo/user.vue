<template>
  <div class="file-manager">
    <h1 class="page-title">图片文件管理</h1>
    
    <!-- 文件上传区域 -->
    <div class="upload-section">
      <h2>上传图片</h2>
      <!-- limit=1限制了 -->
      <el-upload
        class="upload-demo"
        drag
        :action="uploadUrl"
        :headers="headers"
        :data="uploadData"
        :on-success="handleUploadSuccess"
        :on-error="handleUploadError"
        :before-upload="beforeUpload"
       
        :show-file-list="false"
        accept="image/*"
      >
        <el-icon class="el-icon--upload"><upload-filled /></el-icon>
        <div class="el-upload__text">
          拖拽文件到此处或 <em>点击上传</em>
        </div>
        <template #tip>
          <div class="el-upload__tip">
            只能上传jpg/png/gif/bmp/webp格式的图片，且不超过5MB
          </div>
        </template>
      </el-upload>
      
      <!-- 上传进度和结果展示 -->
      <div v-if="uploadResult" class="upload-result">
        <el-alert
          :title="uploadResult.success ? '上传成功' : '上传失败'"
          :type="uploadResult.success ? 'success' : 'error'"
          :description="uploadResult.message"
          show-icon
          closable
          @close="uploadResult = null"
        />
        
        <div v-if="uploadResult.success && uploadResult.data" class="image-preview">
          <h3>图片预览</h3>
          <div class="preview-content">
            <img :src="uploadResult.data.url" :alt="uploadResult.data.originalName" />
            <div class="image-info">
              <p><strong>原始文件名:</strong> {{ uploadResult.data.originalName }}</p>
              <p><strong>服务器文件名:</strong> {{ uploadResult.data.filename }}</p>
              <p><strong>文件大小:</strong> {{ formatFileSize(uploadResult.data.size) }}</p>
              <p><strong>文件类型:</strong> {{ uploadResult.data.contentType }}</p>
              <p><strong>访问URL:</strong> 
                <a :href="uploadResult.data.url" target="_blank">{{ uploadResult.data.url }}</a>
              </p>
              <div class="action-buttons">
                <el-button type="primary" @click="copyToClipboard(uploadResult.data.url)">
                  <el-icon><CopyDocument /></el-icon>
                  复制URL
                </el-button>
                <el-button @click="uploadResult = null">
                  关闭
                </el-button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 图片列表区域 -->
    <div class="image-list-section">
      <div class="section-header">
        <h2>图片列表</h2>
        <div class="list-actions">
          <el-button @click="refreshImageList" :loading="loading">
            <el-icon><Refresh /></el-icon>
            刷新
          </el-button>
          <el-button 
            type="danger" 
            :disabled="selectedImages.length === 0"
            @click="batchDeleteImages"
          >
            <el-icon><Delete /></el-icon>
            批量删除 ({{ selectedImages.length }})
          </el-button>
        </div>
      </div>
      
      <!-- 加载状态 -->
      <div v-if="loading" class="loading-container">
        <el-skeleton :rows="5" animated />
      </div>
      
      <!-- 空状态 -->
      <div v-else-if="images.length === 0" class="empty-state">
        <el-empty description="暂无图片" />
      </div>
      
      <!-- 图片列表 -->
      <div v-else class="image-grid">
        <div 
          v-for="image in images" 
          :key="image.filename" 
          class="image-card"
          :class="{ 'selected': isSelected(image.filename) }"
          @click="toggleSelect(image.filename)"
        >
          <div class="image-container">
            <img 
              :src="image.url" 
              :alt="image.filename" 
              @error="handleImageError"
              @load="handleImageLoad"
            />
            <div class="image-overlay">
              <div class="overlay-content">
                <el-button 
                  type="danger" 
                  size="small" 
                  circle
                  @click.stop="deleteImage(image.filename)"
                >
                  <el-icon><Delete /></el-icon>
                </el-button>
                <el-button 
                  type="primary" 
                  size="small" 
                  circle
                  @click.stop="previewImage(image)"
                >
                  <el-icon><ZoomIn /></el-icon>
                </el-button>
              </div>
            </div>
            <div v-if="isSelected(image.filename)" class="selection-indicator">
              <el-icon><Select /></el-icon>
            </div>
          </div>
          <div class="image-details">
            <p class="filename">{{ truncateText(image.filename, 20) }}</p>
            <p class="file-size">{{ formatFileSize(image.size) }}</p>
          </div>
        </div>
      </div>
      
      <!-- 分页 -->
      <div v-if="images.length > 0" class="pagination-container">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[12, 24, 48, 96]"
          :small="true"
          layout="total, sizes, prev, pager, next, jumper"
          :total="images.length"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>
    
    <!-- 图片预览对话框 -->
    <el-dialog 
      v-model="previewDialogVisible" 
      title="图片预览" 
      width="80%"
      top="5vh"
    >
      <div v-if="currentPreviewImage" class="preview-dialog-content">
        <div class="preview-image-container">
          <img :src="currentPreviewImage.url" :alt="currentPreviewImage.filename" />
        </div>
        <div class="preview-info">
          <h3>图片信息</h3>
          <el-descriptions :column="1" border>
            <el-descriptions-item label="文件名">
              {{ currentPreviewImage.filename }}
            </el-descriptions-item>
            <el-descriptions-item label="文件大小">
              {{ formatFileSize(currentPreviewImage.size) }}
            </el-descriptions-item>
            <el-descriptions-item label="访问地址">
              <el-input 
                :model-value="currentPreviewImage.url" 
                readonly
              >
                <template #append>
                  <el-button @click="copyToClipboard(currentPreviewImage.url)">
                    复制
                  </el-button>
                </template>
              </el-input>
            </el-descriptions-item>
          </el-descriptions>
          <div class="preview-actions">
            <el-button type="primary" @click="openInNewTab(currentPreviewImage.url)">
              <el-icon><View /></el-icon>
              新窗口打开
            </el-button>
            <el-button @click="downloadImage(currentPreviewImage)">
              <el-icon><Download /></el-icon>
              下载
            </el-button>
            <el-button type="danger" @click="deleteImage(currentPreviewImage.filename)">
              <el-icon><Delete /></el-icon>
              删除
            </el-button>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox, ElNotification } from 'element-plus'
import {
  UploadFilled,
  Delete,
  Refresh,
  CopyDocument,
  ZoomIn,
  Select,
  View,
  Download
} from '@element-plus/icons-vue'
import axios from 'axios'
import { getImageList,uploadImage } from '@/api/home'
// 配置
const API_BASE_URL = 'http://127.0.0.1:5081'
const UPLOAD_ENDPOINT = `${API_BASE_URL}/files/uploadImage`
const IMAGE_LIST_ENDPOINT = `${API_BASE_URL}/files/images`
const IMAGE_DELETE_ENDPOINT = (filename) => `${API_BASE_URL}/files/image/${filename}`
const BATCH_DELETE_ENDPOINT = `${API_BASE_URL}/files/images`

// 响应式数据
const images = ref([])
const loading = ref(false)
const selectedImages = ref([])
const uploadResult = ref(null)
const previewDialogVisible = ref(false)
const currentPreviewImage = ref(null)
const currentPage = ref(1)
const pageSize = ref(12)

// 计算属性
const paginatedImages = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return images.value.slice(start, end)
})

// 上传配置
const uploadUrl = UPLOAD_ENDPOINT
const headers = ref({
  // 如果有认证需求，可以在这里添加token
  // 'Authorization': `Bearer ${localStorage.getItem('token')}`
})
const uploadData = ref({})

// 方法
const fetchImageList = async () => {
  loading.value = true
  try {
    const response = await axios.get(IMAGE_LIST_ENDPOINT)
    if (response.data && response.data.data) {
      console.log("sfdf",response.data.data)
      images.value = response.data.data
      ElMessage.success('图片列表加载成功')
    } else {
      images.value = []
      ElMessage.warning('没有找到图片')
    }
  } catch (error) {
    console.error('加载图片列表失败:', error)
    ElMessage.error('加载图片列表失败')
    images.value = []
  } finally {
    loading.value = false
  }
}

const refreshImageList = () => {
  selectedImages.value = []
  currentPage.value = 1
  fetchImageList()
}

const handleUploadSuccess = (response, file) => {
  console.log("fffff",response, file)
  uploadResult.value = {
    success: true,
    message: '上传成功',
    data: response.data
  }
  
  // 刷新图片列表
  fetchImageList()
  
  ElMessage.success('图片上传成功')
}

const handleUploadError = (error, file) => {
  uploadResult.value = {
    success: false,
    message: error.message || '上传失败'
  }
  
  ElMessage.error('图片上传失败')
}

const beforeUpload = (file) => {
  const isImage = file.type.startsWith('image/')
  const isLt5M = file.size / 1024 / 1024 < 5
    
  if (!isImage) {
    ElMessage.error('只能上传图片文件!')
    return false
  }
    
  if (!isLt5M) {
    ElMessage.error('图片大小不能超过5MB!')
    return false
  }
    
  return true
}

const deleteImage = async (filename) => {
  try {
    await ElMessageBox.confirm(
      '确定要删除这张图片吗？此操作不可撤销。',
      '删除确认',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    const response = await axios.delete(IMAGE_DELETE_ENDPOINT(filename))
    
    if (response.data && response.data.success) {
      ElMessage.success('图片删除成功')
      
      // 从列表中移除
      images.value = images.value.filter(img => img.filename !== filename)
      
      // 从已选中列表中移除
      selectedImages.value = selectedImages.value.filter(name => name !== filename)
      
      // 如果正在预览被删除的图片，关闭预览
      if (currentPreviewImage.value && currentPreviewImage.value.filename === filename) {
        previewDialogVisible.value = false
      }
    }
  } catch (error) {
    if (error !== 'cancel') {
      console.error('删除图片失败:', error)
      ElMessage.error('删除图片失败')
    }
  }
}

const batchDeleteImages = async () => {
  if (selectedImages.value.length === 0) return
  
  try {
    await ElMessageBox.confirm(
      `确定要删除选中的 ${selectedImages.value.length} 张图片吗？此操作不可撤销。`,
      '批量删除确认',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    const response = await axios.delete(BATCH_DELETE_ENDPOINT, {
      data: selectedImages.value
    })
    
    if (response.data && response.data.success) {
      ElMessage.success(response.data.message || '批量删除成功')
      
      // 从列表中移除已删除的图片
      images.value = images.value.filter(img => !selectedImages.value.includes(img.filename))
      
      // 清空选中列表
      selectedImages.value = []
      // fetchImageList()
    }
  } catch (error) {
    if (error !== 'cancel') {
      console.error('批量删除失败:', error)
      ElMessage.error('批量删除失败')
    }
  }
}

const previewImage = (image) => {
  currentPreviewImage.value = image
  previewDialogVisible.value = true
}

const toggleSelect = (filename) => {
  const index = selectedImages.value.indexOf(filename)
  if (index === -1) {
    selectedImages.value.push(filename)
  } else {
    selectedImages.value.splice(index, 1)
  }
}

const isSelected = (filename) => {
  return selectedImages.value.includes(filename)
}

const copyToClipboard = (text) => {
  navigator.clipboard.writeText(text)
    .then(() => {
      ElNotification({
        title: '复制成功',
        message: 'URL已复制到剪贴板',
        type: 'success'
      })
    })
    .catch(err => {
      console.error('复制失败:', err)
      ElMessage.error('复制失败')
    })
}

const downloadImage = async (image) => {
  try {
    const response = await axios.get(image.url, { responseType: 'blob' })
    const url = window.URL.createObjectURL(new Blob([response.data]))
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', image.filename)
    document.body.appendChild(link)
    link.click()
    link.remove()
    
    ElMessage.success('下载成功')
  } catch (error) {
    console.error('下载失败:', error)
    ElMessage.error('下载失败')
  }
}

const openInNewTab = (url) => {
  window.open(url, '_blank')
}

const handleImageError = (event) => {
  // 图片加载失败时，替换为默认图片
  event.target.src = `${API_BASE_URL}/files/default-image`
}

const handleImageLoad = (event) => {
  // 图片加载成功
  // console.log('图片加载成功')
}

const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 B'
  
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}

const handleSizeChange = (newSize) => {
  pageSize.value = newSize
  currentPage.value = 1
}

const handleCurrentChange = (newPage) => {
  currentPage.value = newPage
}

// 生命周期钩子
onMounted(() => {
  fetchImageList()
  // getImageList()
})
getImageList().then(response => {
  console.log('图片列表:', response)
}).catch(error => {
  console.error('获取图片列表失败:', error)
})
</script>

<style scoped>
.file-manager {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.page-title {
  text-align: center;
  margin-bottom: 30px;
  color: #409EFF;
}

.upload-section {
  background: #fff;
  border-radius: 8px;
  padding: 24px;
  margin-bottom: 30px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.upload-section h2 {
  margin-top: 0;
  margin-bottom: 20px;
  color: #303133;
}

.upload-demo {
  margin-bottom: 20px;
}

.upload-result {
  margin-top: 20px;
}

.image-preview {
  margin-top: 20px;
  padding: 20px;
  background: #f5f7fa;
  border-radius: 4px;
}

.preview-content {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.preview-content img {
  max-width: 300px;
  max-height: 200px;
  border-radius: 4px;
  object-fit: contain;
}

.image-info {
  flex: 1;
  min-width: 300px;
}

.image-info p {
  margin: 8px 0;
}

.action-buttons {
  margin-top: 15px;
  display: flex;
  gap: 10px;
}

.image-list-section {
  background: #fff;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  flex-wrap: wrap;
  gap: 10px;
}

.list-actions {
  display: flex;
  gap: 10px;
}

.loading-container {
  padding: 40px 0;
}

.empty-state {
  padding: 60px 0;
}

.image-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.image-card {
  border: 1px solid #ebeef5;
  border-radius: 8px;
  overflow: hidden;
  transition: all 0.3s;
  cursor: pointer;
  position: relative;
}

.image-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.image-card.selected {
  border-color: #409EFF;
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
}

.image-container {
  position: relative;
  height: 150px;
  background: #f5f7fa;
  overflow: hidden;
}

.image-container img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  opacity: 0;
  transition: opacity 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.image-card:hover .image-overlay {
  opacity: 1;
}

.overlay-content {
  display: flex;
  gap: 10px;
}

.selection-indicator {
  position: absolute;
  top: 10px;
  right: 10px;
  background: #409EFF;
  color: white;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
}

.image-details {
  padding: 12px;
  background: white;
}

.filename {
  margin: 0;
  font-weight: 500;
  color: #303133;
  word-break: break-all;
}

.file-size {
  margin: 4px 0 0 0;
  color: #909399;
  font-size: 12px;
}

.pagination-container {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

.preview-dialog-content {
  display: flex;
  gap: 30px;
  flex-wrap: wrap;
}

.preview-image-container {
  flex: 1;
  min-width: 300px;
  max-height: 500px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f7fa;
  border-radius: 4px;
  overflow: hidden;
}

.preview-image-container img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.preview-info {
  flex: 1;
  min-width: 300px;
}

.preview-info h3 {
  margin-top: 0;
  margin-bottom: 20px;
  color: #303133;
}

.preview-actions {
  margin-top: 20px;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

@media (max-width: 768px) {
  .image-grid {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  }
  
  .section-header {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .preview-dialog-content {
    flex-direction: column;
  }
  
  .preview-content {
    flex-direction: column;
  }
  
  .preview-content img {
    max-width: 100%;
  }
}
</style>