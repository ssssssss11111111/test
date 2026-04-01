<template>
    <div class="container">
      <div class="class1 red"></div>
      <div class="class1 blue"></div>
      <div class="class1 green"></div>
      <div class="class1 yellow"></div>
      <div class="class1 purple"></div>
      <div class="class1 orange"></div>
      <div class="class1 pink"></div>
      <div class="class1 brown"></div>
    </div>
  </template>
  
  <style>
  .container {
    display: grid;
    /* 第一种 */
    /* grid-template-columns: 100px 100px 100px 100px;三行两列 */
        /* grid-template-rows: 100px 100px; */

        /* 第二种 */
        /* grid-template-columns: repeat(3, 100px); */
     
    gap: 5px;
    max-width: 500px; /* 限制最大宽度 */
    margin: 0 auto; /* 居中显示 */
  }
  
  .class1 {
    width: 100px;
    height: 100px;
  }
  
  .red { background-color: red; }
  .blue { background-color: blue; }
  .green { background-color: green; }
  .yellow { background-color: yellow; }
  .purple { background-color: purple; }
  .orange { background-color: orange; }
  .pink { background-color: pink; }
  .brown { background-color: brown; }
  </style>