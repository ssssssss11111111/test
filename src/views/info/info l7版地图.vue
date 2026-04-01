<template>
    <div class="map-container">
      <div id="map"></div>
    </div>
  </template>
  
  <script setup>
  import { onMounted } from 'vue';
  // 引入L7库
  import * as L7 from '@antv/l7';
  import { GaodeMap } from '@antv/l7-maps';
  
  let scene = null;
  
  onMounted(() => {
    // 初始化地图场景
    scene = new L7.Scene({
      id: 'map',
      map: new GaodeMap({
        style: 'dark',
        center: [120.19382669582967, 30.258134],
        pitch: 0,
        zoom: 12,
        token: '818188a008182485b56fd86204d071fd', // 替换为实际的token
      }),
    });
  
    // 加载数据并添加图层
    fetchDataAndAddLayer();
  });
  
  const fetchDataAndAddLayer = () => {
    fetch('https://gw.alipayobjects.com/os/rmsportal/oVTMqfzuuRFKiDwhPSFL.json')
      .then((res) => res.json())
      .then((data) => {
        const pointLayer = new L7.PointLayer({})
          .source(data.list, {
            parser: {
              type: 'json',
              x: 'j',
              y: 'w',
            },
          })
          .shape('cylinder')
          .size('t', function (level) {
            return [1, 2, level * 2 + 20];
          })
          .color('t', [
            '#094D4A',
            '#146968',
            '#1D7F7E',
            '#289899',
            '#34B6B7',
            '#4AC5AF',
            '#5FD3A6',
            '#7BE39E',
            '#A1EDB8',
            '#CEF8D6',
          ]);
        
        scene.addLayer(pointLayer);
      });
  };
  
  // 组件卸载时清理资源
  // onUnmounted(() => {
  //   if (scene) {
  //     scene.destroy();
  //   }
  // });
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