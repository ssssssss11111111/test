<template>
    <div class="map-container">
        <div id="map"></div>
    </div>
</template>

<script setup>
// 合并导入语句，避免重复导入
import { Scene, LineLayer } from '@antv/l7';
import { GaodeMap } from '@antv/l7-maps';

const scene = new Scene({
  id: 'map',
  map: new GaodeMap({
    center: [120.15, 30.246],
    zoom: 13.5,
    style: 'dark',
    rotation: -90,
    token: '818188a008182485b56fd86204d071fd'
  }),
});

scene.addImage(
  'arrow',
  'https://gw.alipayobjects.com/zos/bmw-prod/ce83fc30-701f-415b-9750-4b146f4b3dd6.svg',
);

fetch('https://gw.alipayobjects.com/os/basement_prod/40ef2173-df66-4154-a8c0-785e93a5f18e.json')
  .then((res) => res.json())
  .then((data) => {
    const layer = new LineLayer({})
      .source(data)
      .size(3)
      .shape('line')
      .texture('arrow')
      .color('rgb(22,119,255)')
      .animate({
        interval: 1,
        duration: 1,
        trailLength: 2,
      })
      .style({
        opacity: 0.6,
        lineTexture: true,
        iconStep: 10,
        borderWidth: 0.4,
        borderColor: '#fff',
      });
    scene.addLayer(layer);
  });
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