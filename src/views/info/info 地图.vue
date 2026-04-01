<template>
    <div class="map-container">
        <div id="container" class="map"></div>
        <div v-if="locationInfo" class="location-info">
            <p>经度: {{ locationInfo.lng }}</p>
            <p>纬度: {{ locationInfo.lat }}</p>
            <p>精度: {{ locationInfo.accuracy }} 米</p>
        </div>
    </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import AMapLoader from '@amap/amap-jsapi-loader'

const map = ref(null)
const marker = ref(null)
const locationInfo = ref(null)
const geolocation = ref(null)

onMounted(() => {
    initMap()
})

onUnmounted(() => {
    // 清理地图资源
    if (map.value) {
        map.value.destroy()
    }
})

const initMap = async () => {
    try {
        const AMap = await AMapLoader.load({
            key: '818188a008182485b56fd86204d071fd',
            version: '2.0',
            plugins: ['AMap.Geolocation']
        })

        // 创建地图实例
        map.value = new AMap.Map('container', {
            zoom: 15,
            center: [116.397428, 39.90923],
            viewMode: '2D'
        })

        // 创建定位对象
        geolocation.value = new AMap.Geolocation({
            enableHighAccuracy: true,
            timeout: 10000,
            buttonPosition: 'RB',
            buttonOffset: new AMap.Pixel(10, 20),
            zoomToAccuracy: true
        })

        map.value.addControl(geolocation.value)

        // 获取定位
        geolocation.value.getCurrentPosition((status, result) => {
            if (status === 'complete') {
                const { position, accuracy } = result

                // 更新位置信息
                locationInfo.value = {
                    lng: position.lng,
                    lat: position.lat,
                    accuracy: accuracy
                }

                // 添加或更新标记点
                if (marker.value) {
                    marker.value.setPosition(position)
                } else {
                    marker.value = new AMap.Marker({
                        position: position,
                        map: map.value
                    })
                }

                // 添加定位精度圈
                const circle = new AMap.Circle({
                    center: position,
                    radius: accuracy,
                    fillOpacity: 0.2,
                    strokeWeight: 1
                })
                map.value.add(circle)

                // 移动地图中心点
                map.value.setCenter(position)
            } else {
                console.error('定位失败:', result)
                //  alert('定位失败，请检查定位权限！')
            }
        })
    } catch (e) {
        console.error('地图加载失败：', e)
        // alert('地图加载失败，请检查网络连接！')
    }
}



</script>

<style scoped>
.map-container {
    position: relative;
    width: 100%;
    height: 100%;
}

.map {
    width: 100%;
    height: 500px;
}

.location-info {
    position: absolute;
    top: 10px;
    left: 10px;
    background: rgba(255, 255, 255, 0.9);
    padding: 10px;
    border-radius: 4px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
    z-index: 10;
}
</style>