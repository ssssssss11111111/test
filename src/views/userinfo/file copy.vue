<template>
    <div class="upload-container">
        <el-upload
            :http-request="handleCustomUpload"
            :show-file-list="true"
            accept="*/*"
            drag
        >
            <el-icon class="el-icon--upload"><UploadFilled /></el-icon>
            <div class="el-upload__text">
                拖拽文件到此处或<em>点击上传</em>
            </div>
        </el-upload>

     
        <div v-if="imageList.length > 0" class="image-grid">
            <div 
                v-for="(img, index) in imageList" 
                :key="index" 
                class="image-item"
            >
                <div class="image-wrapper">
                    <el-image 
                        style="width: 100px; height: 100px" 
                        :src="img.url || img.path" 
                        :fit="'cover'"
                        :preview-src-list="getImageUrls()"
                        :preview-teleported="true"
                    />
                    <div class="delete-btn" @click="deleteSingleImage(img.filename || img.name, index)">
                        <el-icon><Delete /></el-icon>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { UploadFilled, Delete } from '@element-plus/icons-vue'
import { getImageList, uploadImage, deleteImage } from '@/api/home'

// 响应式数据
const imageList = ref([])

// 自定义上传方法
function handleCustomUpload(file) {
  console.log("file+++",file)
    uploadImage(file.file)
        .then(response => {
             console.log ("response",response)
        })
}

// 获取图片列表
function getImage() {
    getImageList()
        .then(response => {
            if (response && response.data && response.data.data) {
                // 根据实际API返回的数据结构调整
                imageList.value = Array.isArray(response.data.data) ? response.data.data : []
            }
        })
        .catch(error => {
            console.error('获取图片列表失败:', error)
        })
}

// 删除单个图片
const deleteSingleImage = async (filename, index) => {
    try {
        await deleteImage(filename)
        // 从本地列表中移除已删除的图片
        imageList.value.splice(index, 1)
    
        ElMessage.success('删除成功')
    } catch (error) {
        console.error('删除失败:', error)
        ElMessage.error('删除失败')
    }
}

// 获取图片URL数组用于预览
const getImageUrls = () => {
    return imageList.value.map(img => img.url || img.path).filter(url => url)
}

// 生命周期钩子
onMounted(() => {
    getImage()
})
</script>

<style scoped>
.upload-container {
    padding: 20px;
}

.image-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 15px;
    margin-top: 20px;
}

.image-item {
    display: flex;
    justify-content: center;
    align-items: center;
}

.image-wrapper {
    position: relative;
    display: inline-block;
}

.delete-btn {
    position: absolute;
    top: -10px;
    right: -10px;
    background-color: rgba(0, 0, 0, 0.5);
    color: white;
    border-radius: 50%;
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 10;
}

.delete-btn:hover {
    background-color: rgba(255, 0, 0, 0.7);
}
</style>