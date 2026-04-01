import { defineStore } from 'pinia'
 


 
// 页面-记录id
export const useFormStore = defineStore('form', {
  // 容器的内容
  // state：用来存储全局状态/数据，可以理解为数据配置的位置
  // data
  state: () => {
    return {
      info: {
        name: "",
        status: 0,
      }

    }
  },
  // 相当于计算属性
  getters: {},
  // 定义修改数据的方法
  // 相当于methods
  actions: {
    // 接收参数
    changeStoreName(parm) {
      this.info = parm
    },
    getInfo() {//得到
      return this.info
    }
  },
  persist: {
    enabled: true
  },
})