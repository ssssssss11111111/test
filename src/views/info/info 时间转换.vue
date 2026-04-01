<template>
    <div class="map-container">
        开始时间
        {{ timestart }}
        结束时间
        {{ timeend }}
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const time = ref("")
const timestart = ref("")
const timeend = ref("")

onMounted(() => {
    completeSetting()
})

function completeSetting() {
    // 格式化为 yyyy-MM-dd HH:mm:ss 格式
    const currentTime = new Date();
    const formatTime = (date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');
        return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    };

    time.value = formatTime(currentTime);

    // 获取加2分钟后的时间戳
    const timestampStart = getCurrentTimePlus2Minutes();
    // 将时间戳转换为时间字符串
    timestart.value = timestampToTime(timestampStart);

    // 基于timestart再加10分钟得到timeend
    const timestampEnd = getCurrentTimePlus10Minutes(timestampStart * 1000); // 需要毫秒数
    timeend.value = timestampToTime(Math.floor(timestampEnd));
}

function getCurrentTimePlus2Minutes() {
    const now = new Date();
    // 加2分钟
    const twoMinutesLater = new Date(now.getTime() + 2 * 60 * 1000);
    // 将秒数设置为00
    twoMinutesLater.setSeconds(0);
    // 毫秒也归零
    twoMinutesLater.setMilliseconds(0);
    return Math.floor(twoMinutesLater.getTime() / 1000);
}

function timestampToTime(timestamp) {
    const date = new Date(timestamp * 1000);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = "00"; // 固定秒数为00

    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

function getCurrentTimePlus10Minutes(data) {
    // data 是毫秒数
    const tenMinutesLater = new Date(data + 10 * 60 * 1000);
    // 将秒数设置为00
    tenMinutesLater.setSeconds(0);
    // 毫秒也归零
    tenMinutesLater.setMilliseconds(0);
    return Math.floor(tenMinutesLater.getTime() / 1000);
}
</script>

<style scoped>
.map-container {
    width: 100%;
    height: 100vh;
    overflow: hidden;
    margin: 0;
}

#map {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 100%;
}
</style>