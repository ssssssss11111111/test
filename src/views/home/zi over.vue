<template>
    <div class="dashboard-container">
        <!-- 头部标题区域 -->
        <div class="header">
            <dv-decoration-8 class="header-decoration" />
            <div class="title">数据可视化大屏展示</div>
            <dv-decoration-8 class="header-decoration" />
        </div>

        <!-- 左面 -->
        <div>
            <div style="width: 500px;height: 350px;">
                <dv-border-box10>
                    <div>

                        <div>
                            <dv-scroll-ranking-board :config="config" style="width:100%;height:300px" />
                        </div>
                        <div style="display: flex;justify-content: flex-end;">
                            <el-button @click="addData">
                                增加数据
                            </el-button>
                        </div>

                    </div>
                </dv-border-box10>
            </div>
            <div style="margin-top: 20px;">
                <div style="width: 500px; height:400px;">
                    <dv-border-box9>
                        <div
                            style="width: 100%; height: 100%; display: flex; justify-content: center; align-items: center;">
                            <wave style="width: 90%; height: 90%;" />
                        </div>
                    </dv-border-box9>
                </div>
            </div>
        </div>

    </div>


</template>

<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { BorderBox12 as DvBorderBox12 } from '@kjgl77/datav-vue3'
import { BorderBox10 as DvBorderBox10 } from '@kjgl77/datav-vue3'
import { BorderBox9 as DvBorderBox9 } from '@kjgl77/datav-vue3'
import wave from './wave.vue'
const handelClick = () => {
    width.value += 2
    borderRef.value?.initWH()
}

const config = reactive({
    data: [
        {
            name: '周口',
            value: 55,
        },
        {
            name: '南阳',
            value: 120,
        },
        {
            name: '西峡',
            value: 78,
        },
        {
            name: '驻马店',
            value: 66,
        },
        {
            name: '新乡',
            value: 80,
        },
        {
            name: '信阳',
            value: 45,
        },
        {
            name: '漯河',
            value: 29,
        },
    ],
    unit: '万元',
})

const addData = () => {
    config.data.push({
        name: `新增城市${Math.floor(Math.random() * 100)}`,
        value: Math.floor(Math.random() * 100),
    })
}


</script>

<style scoped>
.dashboard-container {
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #0f2c5a, #1a3d6d);
    /* 表示创建一个线性渐变背景 */
    color: #fff;
    overflow: hidden;

}

.header {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
}

.header-decoration {
    width: 300px;
    height: 40px;
}

.title {
    font-size: 32px;
    font-weight: bold;
    margin: 0 20px;
    color: #00ffff;
    text-shadow: 0 0 10px rgba(0, 255, 255, 0.7);
}

.main-content {
    display: flex;
    padding: 20px;
    height: calc(100% - 120px);
}

.left-panel,
.right-panel {
    width: 25%;
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.center-panel {
    width: 50%;
    padding: 0 20px;
    display: flex;
    align-items: center;
}

.panel-item {
    flex: 1;
}

.border-box {
    width: 100%;
    height: 100%;
    padding: 15px;
}

.chart-title {
    font-size: 18px;
    font-weight: bold;
    margin-bottom: 10px;
    color: #00ffff;
}

.chart-container {
    width: 100%;
    height: calc(100% - 30px);

}

.center-content {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}

.main-title {
    font-size: 24px;
    font-weight: bold;
    margin-bottom: 20px;
    color: #00ffff;
}

.ring-chart {
    width: 100%;
    height: calc(100% - 50px);
}

.scroll-board {
    width: 100%;
    height: calc(100% - 30px);
}

.decoration-11 {
    position: absolute;
    bottom: 20px;
    left: 20px;
    width: 200px;
    height: 60px;
}

.decoration-text {
    color: #00ff00;
    font-weight: bold;
    text-align: center;
    line-height: 60px;
}

.decoration-12 {
    position: absolute;
    bottom: 20px;
    right: 20px;
    width: 150px;
    height: 150px;
}
</style>