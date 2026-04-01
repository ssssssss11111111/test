<template>
    <div>

    </div>
</template>
<script setup>
import { ref, onMounted, computed } from 'vue'
import { FileUploader } from '@/api/home'
onMounted(() => {
    classinfo()
})

function classinfo() {
    let obj = {
        // 使用相对路径或服务器路径替代本地绝对路径
        srcName: "/images/1.png",  // 示例：使用相对路径
        destName: "/uploads/1.1.jpg"  // 示例：使用相对路径
    }

    FileUploader(obj)
        .then(res => {
            console.log("sdd", res.data)
        })
        .catch(err => {
            console.error("上传失败:", err)
        })
}
</script>