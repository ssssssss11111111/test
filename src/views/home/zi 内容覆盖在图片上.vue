<script setup>
import { ref } from 'vue'
import mapImage from '@/assets/map.png'
import mapImage1 from '@/assets/map1.png'
const backgroundUrl = ref(mapImage)
const backgroundUrl1 = ref(mapImage1)
</script>

<template>
  <div class="simple-background" :style="{ backgroundImage: `url(${backgroundUrl})` }">
    <div class="image-container">
      <img :src="backgroundUrl1" alt="地图">
      <div  class="overlay-content1">fsdfg</div>
      <div class="overlay-content">
        这里 
      </div>
    </div>
  </div>
</template>

<style scoped>
.simple-background {
  width: 100vw;
  height: 100vh;
  background-size: cover;
  background-position: center;
}

.image-container {
  position: relative;
  display: inline-block;
}

.overlay-content {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  font-size: 20px;
  text-align: center;
 
  padding: 10px;
  border-radius: 5px;
}

.overlay-content1 {
  position: absolute;
  top: 50%;
 
  transform: translate(-50%, -50%);
  color: white;
  font-size: 20px;
  
  padding: 10px;
  border-radius: 5px;
}
</style>