<template>
  <div class="image-container">
    <img :src="imageSrc" alt="描述图片" />
    <div class="text-top">顶部文字</div>
    <div class="text-center">中间文字</div>
    <div class="text-bottom">底部文字</div>
  </div>
</template>

<script>
import imageSrc from '/src/assets/2.png'

export default {
  data() {
    return {
      imageSrc: imageSrc
    }
  }
}
</script>

<style scoped>
.image-container {
  position: relative;
  display: inline-block;
}

.image-container img {
  width: 100%;
  height: auto;
}

.text-top {
  position: absolute;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  color: white;
  font-size: 20px;
  font-weight: bold;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
}

.text-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  font-size: 24px;
  font-weight: bold;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
}

.text-bottom {
  position: absolute;
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);
  color: white;
  font-size: 20px;
  font-weight: bold;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
}
</style>