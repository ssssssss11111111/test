// @/api/home.js
import axios from 'axios'

export const FileUploader = (data) => {
  // 确保URL路径与后端控制器匹配
  return axios.post('/files/FileUploader', data)
}