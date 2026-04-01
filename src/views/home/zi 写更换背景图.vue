<template>
  <div class="container"  :style="{ backgroundImage: 'url(' + backgroundImg + ')' }" >
    <el-button @click="change">更换背景图</el-button>

    <el-dialog v-model="showImageSelector" title="选择背景图片" width="70%">
      <p>请选择您喜欢的背景图片</p>
      <div class="image-grid">
        <!-- <div v-for="(img, index) in images" :key="index" class="image-item" @click="selectImage(img)"> -->
           <div v-for="(img, index) in images" :key="index" class="image-item" @click="selectImage(img)">
          <img :src="img" alt="背景图片" />
        </div>
      </div>
      <div @click="app">应用</div>
      <el-button @click="closeModal">关闭</el-button>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const backgroundImg = ref('')
const showImageSelector = ref(false)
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

function selectImage(data){
  selectedImage.value = data

}

function app(){
  backgroundImg.value = selectedImage.value
  closeModal() 

}
function change() {
  showImageSelector.value = true
}

function closeModal() {
  showImageSelector.value = false
}
</script>

<style>
.image-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
  padding: 16px 0;
}
.container {
  width: 100%;
  height: 100vh;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  transition: background-image 0.5s ease;
}

/* .image-item {
  width: 100%;
  height: 200px;
  cursor: pointer;
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.2s;
}

.image-item:hover {
  transform: scale(1.05);
} */

.image-item img {
  width: 100%;
  height: 100%;
  /* object-fit: cover; */
}
</style>