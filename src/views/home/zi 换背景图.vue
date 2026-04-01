<template>
  <div class="container" :style="{ backgroundImage: 'url(' + backgroundImg + ')' }">
    <!-- 主界面 -->
    <div class="main-content">
      <h1>主界面</h1>
      <button @click="showImageSelector = true" class="open-btn">选择背景图片</button>
    </div>

    <!-- 图片选择弹窗 -->
    <div v-if="showImageSelector" class="modal-overlay" @click="closeModal">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h2>选择背景图片</h2>
          <button @click="closeModal" class="close-btn">&times;</button>
        </div>
        <div class="image-gallery">
          <div 
            v-for="(img, index) in images" 
            :key="index"
            class="image-item"
            :class="{ selected: selectedImage === img }"
            @click="selectImage(img)"
          >
            <img :src="img" :alt="'背景图片' + (index + 1)" />
          </div>
        </div>
        <div class="modal-footer">
          <button @click="applyBackground" class="apply-btn" :disabled="!selectedImage">
            应用背景
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// 默认背景图片
const backgroundImg = ref('')
// 是否显示图片选择器
const showImageSelector = ref(false)
// 选中的图片
const selectedImage = ref('')

// 预设图片列表
const images = [
  'https://picsum.photos/id/10/600/400',
  'https://picsum.photos/id/11/600/400',
  'https://picsum.photos/id/12/600/400',
  'https://picsum.photos/id/13/600/400',
  'https://picsum.photos/id/14/600/400',
  'https://picsum.photos/id/15/600/400'
]

// 关闭模态框
function closeModal() {
  showImageSelector.value = false
}

// 选择图片
function selectImage(img) {
  selectedImage.value = img
}

// 应用背景图片
function applyBackground() {
  if (selectedImage.value) {
    backgroundImg.value = selectedImage.value
    closeModal()
  }
}
</script>

<style scoped>
.container {
  width: 100%;
  height: 100vh;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  transition: background-image 0.5s ease;
}

.main-content {
  padding: 20px;
  text-align: center;
  color: white;
  text-shadow: 1px 1px 2px black;
}

.open-btn {
  padding: 12px 24px;
  font-size: 16px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-top: 20px;
}

.open-btn:hover {
  background-color: #359c6d;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background-color: white;
  border-radius: 8px;
  width: 90%;
  max-width: 800px;
  max-height: 90vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.modal-header {
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #eee;
}

.modal-header h2 {
  margin: 0;
  color: #333;
}

.close-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #999;
}

.close-btn:hover {
  color: #333;
}

.image-gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 15px;
  padding: 20px;
  overflow-y: auto;
  flex-grow: 1;
}

.image-item {
  border: 2px solid transparent;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
  height: 150px;
  overflow: hidden;
}

.image-item:hover {
  transform: scale(1.05);
  border-color: #ddd;
}

.image-item.selected {
  border-color: #42b983;
  box-shadow: 0 0 0 2px #42b983;
}

.image-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.modal-footer {
  padding: 20px;
  border-top: 1px solid #eee;
  text-align: right;
}

.apply-btn {
  padding: 10px 20px;
  font-size: 16px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.apply-btn:disabled {
  background-color: #cccccc;
  cursor: not-allowed;
}

.apply-btn:hover:not(:disabled) {
  background-color: #359c6d;
}
</style>