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

function handleCustomUpload(params) {
    console.log("params",params)
    const file = params.file;
    
    console.log("原始文件:", file);
    
    const formData = new FormData();
    formData.append('file', file);
    
    // 显示上传进度提示
    const loading = ElMessage.info('正在上传...');
    
    uploadImage(formData)
        .then(response => {
            console.log("response", response);
            
            // 检查响应是否成功
            if (response && response.data && response.data.code === 200) {
                // 假设成功响应结构
                const newFile = {
                    filename: response.data.data?.fileName || file.name,
                    url: response.data.data?.url || response.data.data?.path,
                    path: response.data.data?.url || response.data.data?.path
                };
                
                imageList.value.unshift(newFile);
                ElMessage.success('上传成功');
            } else {
                // 处理业务逻辑错误
                const errorMsg = response.data?.message || '上传失败';
                ElMessage.error(errorMsg);
                console.error('上传失败:', response);
            }
        })
        .catch(error => {
            // 处理网络错误或服务器错误
            console.error('上传错误:', error);
            let errorMessage = '上传失败';
            
            if (error.response) {
                // 服务器响应了错误状态码
                errorMessage = `服务器错误: ${error.response.status}`;
                if (error.response.data?.message) {
                    errorMessage += ` - ${error.response.data.message}`;
                }
            } else if (error.request) {
                // 请求发送了但没有收到响应
                errorMessage = '网络连接失败，请检查网络';
            } else {
                // 其他错误
                errorMessage = error.message || '未知错误';
            }
            
            ElMessage.error(errorMessage);
        });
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