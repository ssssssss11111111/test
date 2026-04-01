<template>
  <div class="dashboard-container" :style="{ backgroundImage: `url(${backgroundUrl})` }">
    <!-- 头部标题区域 -->
    <div style="display: flex;justify-content: center;">
      <div class="header">
        <dv-decoration-8 class="header-decoration" />
        <div class="title">数据可视化大屏展示</div>
        <dv-decoration-8 class="header-decoration" />
      </div>
      <div>

        <svg class="icon" style="width: 20px; height: 20px;  cursor: pointer;" @click="openColorPicker">
          <use xlink:href="#icon-pifuzhuti-xianxing"></use>
        </svg>

        <input ref="colorPickerRef" type="color" v-model="selectedColor" @input="changeBackgroundColor"
          class="hidden-color-picker" />
      </div>
    </div>


    <div style="display: flex;">
      <!-- 左面 -->
      <div class="left-panel">
        <div style="width: 100%; height: 350px;">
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
          <div style="width: 100%; height:350px;">
            <dv-border-box9>
              <div style="width: 100%; height: 100%; display: flex; justify-content: center; align-items: center;">
                <wave style="width: 90%; height: 90%;" />
              </div>
            </dv-border-box9>
          </div>
        </div>
      </div>

      <!-- 中间 -->
      <div class="center-panel">
        <div style="width: 100%; height: 100%; display: flex; flex-direction: column;">
          <div style="flex: 1;">
            <dv-border-box13>
              <div style="width: 100%; height: 100%; display: flex; justify-content: center; align-items: center;">
                <ziwave style="width: 100%; height: 90%;" />
              </div>
            </dv-border-box13>
          </div>
          <div style="display: flex;flex: 1; margin-top: 20px;">
            <!-- 添加柱状图 -->
            <div style="flex: 1; margin-top: 20px;">
              <dv-border-box12>
                <div style="width: 100%; height: 100%; display: flex; justify-content: center; align-items: center;">
                  <wave4 style="width: 90%; height: 90%;" />
                </div>
              </dv-border-box12>
            </div>
            <!-- 添加柱状图 -->
            <div style="flex: 1; margin-top: 20px;">
              <dv-border-box12>
                <div
                  style="width: 100%; height: 100%; display: flex; justify-content: space-around; align-items: center;">
                  <!-- 人口统计 -->
                  <div style="text-align: center;">
                    <div style="font-size: 20px; color: #00ffff;">人数</div>
                    <dv-digital-flop :config="populationConfig" style="width:100px;height:50px;" />
                  </div>

                  <!-- 班级数量 -->
                  <div style="text-align: center;">
                    <div style="font-size: 20px; color: #00ffff;">班级</div>
                    <dv-digital-flop :config="classConfig" style="width:100px;height:50px;" />
                  </div>

                  <!-- 在校人数 -->
                  <div style="text-align: center;">
                    <div style="font-size: 20px; color: #00ffff;">在校人数</div>
                    <dv-digital-flop :config="studentConfig" style="width:100px;height:50px;" />
                  </div>
                </div>
              </dv-border-box12>
            </div>
             
          </div>

        </div>
      </div>

      <!-- 右面 -->
      <div class="right-panel">
        <div style="width: 100%; height: 350px;">
          <dv-border-box10>
            <div style="width: 100%; height: 100%; display: flex; justify-content: center; align-items: center;">
              <wave5 style="width: 90%; height: 90%;" />
            </div>
          </dv-border-box10>
        </div>
        <div style="margin-top: 20px;">
          <div style="width: 100%; height:350px;">
            <dv-border-box9>
              <div style="width: 100%; height: 100%; display: flex; justify-content: center; align-items: center;">
                <wave2 style="width: 90%; height: 90%;" />
              </div>
            </dv-border-box9>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive, computed } from 'vue'
import { BorderBox12 as DvBorderBox12 } from '@kjgl77/datav-vue3'
import { BorderBox10 as DvBorderBox10 } from '@kjgl77/datav-vue3'
import { BorderBox9 as DvBorderBox9 } from '@kjgl77/datav-vue3'
import { Charts as DvCharts } from '@kjgl77/datav-vue3'
import mapImage from '@/assets/map.png'
const backgroundUrl = ref(mapImage)
import wave from './wave.vue'
import wave2 from './wave2.vue'
import wave3 from './wave3.vue'
import wave4 from './wave4.vue'
import wave5 from './wave5.vue'
import ziwave from './ziwave.vue'
// 定义人口、班级和在校人数的数据配置
const populationConfig = reactive({
  number: [1200],
  content: '{nt}人',
  textAlign: 'center',
  style: {
    fill: '#00ffff'
  }
})

const classConfig = reactive({
  number: [45],
  content: '{nt}个',
  textAlign: 'center',
  style: {
    fill: '#00ffff'
  }
})

const studentConfig = reactive({
  number: [100],
  content: '{nt}人',
  textAlign: 'center',
  style: {
    fill: '#00ffff'
  }
})
const cityName = ref('测试')
const cityValue = ref(58)

const conf = reactive({
  lineWidth: 24,
  digitalFlopStyle: {
    fill: 'pink',
  },
  data: [
    {
      name: '杭州',
      value: 98,
    },
    {
      name: '金华',
      value: 150,
    },
    {
      name: '宁波',
      value: 62,
    },
    {
      name: '太原',
      value: 54,
    },
  ],
})

const barChartOption = reactive({
  title: {
    text: '柱状图示例'
  },
  tooltip: {},
  xAxis: {
    type: 'category',
    data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  },
  yAxis: {
    type: 'value'
  },
  series: [{
    data: [120, 200, 150, 80, 70, 110, 130],
    type: 'bar',
    showBackground: true,
    backgroundStyle: {
      color: 'rgba(220, 220, 220, 0.3)'
    }
  }]
})

const handelClick = () => {
  // width.value += 2
  // borderRef.value?.initWH()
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
//背景颜色修改
const colorPickerRef = ref(null)

const selectColor = (color) => {
  selectedColor.value = color
}

const openColorPicker = () => {
  colorPickerRef.value.click()
}
// 用户选择的颜色
const selectedColor = ref('#0c4783')

// 计算当前背景颜色（优先使用用户选择的颜色）
const backgroundColor = computed(() => {
  return selectedColor.value
})

const changeBackgroundColor = (event) => {
  selectedColor.value = event.target.value
}
</script>

<style scoped>
.dashboard-container {
  width: 100%;
  height: 100%;
  /* background: linear-gradient(135deg, #0f2c5a, #1a3d6d); */
  /* 透明背景色 就因为这个没有背景色*/
  background: transparent;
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

/* 新增/修改的样式 */
.left-panel,
.right-panel {
  width: 400px;
  /* 固定较小宽度 */
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.center-panel {
  flex: 1;
  /* 自动占用剩余空间 */
  display: flex;
  align-items: center;
  padding: 0 20px;
}


.color-picker-container {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 10px 0;
}

.color-buttons {
  display: flex;
  gap: 5px;
  align-items: center;
}

.color-button {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 2px solid #fff;
  cursor: pointer;
  transition: transform 0.2s;
}

.color-button:hover {
  transform: scale(1.1);
}

.color-button.active {
  border-color: #00ffff;
  box-shadow: 0 0 5px #00ffff;
}

.custom-color-button {
  background-color: #4a4a4a;
  color: white;
  border: 1px solid #ccc;
  border-radius: 4px;
  padding: 5px 10px;
  cursor: pointer;
}

.hidden-color-picker {
  display: none;
}
</style>