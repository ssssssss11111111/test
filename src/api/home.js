import { API_CONFIG } from "@/config/index.js";
import request from '@/api/index.js'
import axios from 'axios' // 用于下载图片
import { customAlphabet } from 'nanoid'
const nanoid_numz8 = customAlphabet('abcdefghijklmnopqrstuvwxyz', 8)
export const admintask = (obj) => {
    return request(API_CONFIG.adminApi, obj, "POST")
}

export const admincheck = (obj) => {
    return request(API_CONFIG.admincheckApi, obj, "POST")
}
export const admincheckall = () => {
    return request(API_CONFIG.admincheckallApi, {}, "POST")
}

export const classadd = (obj) => {
    return request(API_CONFIG.classaddApi, obj, "POST")
}

export const classaddzi = (obj) => {
    return request(API_CONFIG.classaddziApi, obj, "POST")
}

export const classcheck = () => {
    return request(API_CONFIG.classcheckApi, {}, "POST")
}

export const classdele = (id) => {

    let obj = {
        id: id
    }
    console.log("obj",obj)
    return request(API_CONFIG.classdeleApi, obj, "POST")
}


export const classalldele = (params) => {
    // 如果传入的是数组，转换为 deleid 格式
    if (Array.isArray(params)) {
        let obj = {
            deleid: params,
            timeStamp: new Date().getTime(),
            userid: localStorage.getItem('userid') || ""
        }
    
        return request(API_CONFIG.classalldeleApi, obj, "POST")
    }
   
}

export const classcheckzi = () => {
    return request(API_CONFIG.classcheckziApi, {}, "POST")
}

export const classcheckid = (id) => {

    let obj = {
        id: id
    }
    console.log("obj",obj)
    return request(API_CONFIG.classcheckidApi, obj, "POST")
}

export const classzidele = (id) => {

    let obj = {
        id: id
    }
    console.log("obj",obj)
    return request(API_CONFIG.classzideleApi, obj, "POST")
}

export const FileUploader = (obj) => {
    return request(API_CONFIG.FileUploaderApi, obj, "POST")
}

export const classzhuid = (id) => {
    return request(API_CONFIG.classzhuidApi,  {id:id}, "POST")
}

export const getdepartmentlist = () => {
    return request(API_CONFIG.getdepartmentlistApi, {}, "POST")
}
//上传图片
// export const uploadImage = (formData) => {
//     return axios({
//         url: API_CONFIG.uploadImageApi,
//         method: 'POST',
//         data: formData,
//         headers: {
//             'Content-Type': 'multipart/form-data'
//         }
//     });
// };
// 上传图片 - 使用 axios 直接处理 FormData
// 上传图片 - 使用 axios 直接处理 FormData
export const uploadImage = (formData) => {
    // 详细调试 FormData 内容
    console.log("=== FormData Debug Info ===");
    console.log("FormData object:", formData);
    
    // 遍历 FormData 中的所有键值对
    for (let [key, value] of formData.entries()) {
        console.log(key, value);
    }
    
    // 检查是否有文件
    const fileEntry = formData.get('file');
    console.log("File entry:", fileEntry);
    if (fileEntry) {
        console.log("File name:", fileEntry.name);
        console.log("File size:", fileEntry.size);
        console.log("File type:", fileEntry.type);
    }
    
    console.log("=========================");
    
    return axios({
        url: API_CONFIG.uploadImageApi,
        method: 'POST',
        data: formData,
        headers: {
            // 不设置 Content-Type，让浏览器自动设置
        },
        timeout: 60000
    });
};
// 在 api/home.js 中
// 修改 uploadImage 函数 - 使用 axios 直接调用而不是封装的 request
// 在 src/api/home.js 中修改
// export function uploadImage(fileData) {
//     return axios({
//         url: API_CONFIG.uploadImageApi,
//         method: 'POST',
//         data: fileData,
//         // 不要手动设置 Content-Type，让浏览器自动设置
//         headers: {
//             // 'Content-Type': 'multipart/form-data'  // 删除这行
//         },
//         timeout: 60000
//     });
// }
/**
 * 获取图片列表
 */
export const getImageList = () => {
    return request(API_CONFIG.imageListApi, {}, "GET")
}


/**
 * 删除单个图片
 */
export const deleteImage = (filename) => {
    return request(API_CONFIG.imageDetailApi(filename), {}, "DELETE")
  }

/**
 * 批量删除图片
 */
export const batchDeleteImages = (filenames) => {
  return axios.delete(API_CONFIG.batchDeleteImagesApi, {
    data: filenames
  })


}



export const addcheckimagecheck = () => {
    return request(API_CONFIG.addcheckimageApi, {}, "POST")
}
// 专门用于文件上传的函数
// 传入 parentId 参数
export const imagetest = (file, parentId) => {
    console.log("fdsfs",file, parentId)
    let name = nanoid_numz8();
    var suffix = file.name.substring(file.name.lastIndexOf("."));
    
    let formData = new FormData();
    formData.append('file', file);
    formData.append('fileName', name + suffix);
    // 👇 关键：把 parentid 加进去（和后端参数名完全一致）
    formData.append('parentid', parentId);

    return axios({
        url: API_CONFIG.imageListApi,
        method: 'POST',
        data: formData,
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    });
};


export const getimageListcheck = () => {
    return request(API_CONFIG.getimageListApi, {}, "GET")
}

 
export function getFileNameFromUrl(url) {
    const urlObject = new URL(url);
    const path = urlObject.pathname;
    return path.substring(path.lastIndexOf('/') + 1);
  }
 
export   async function downFileUrl(surl,name) {
    console.log("dddd",surl,name)
  
const ishttps = 'https:' == document.location.protocol ? true : false;
var isUrl = 'http://'
if (ishttps) {
  isUrl = 'https://'
} else {
  isUrl = 'http://'
}
surl = surl.replace("http://", '');
surl= surl.replace("https://", '');
surl = isUrl+surl
// console.log("surl ",surl)
    try {
      const response = await fetch(surl);
      if (!response.ok) throw new Error('网络错误');
  
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
  
      const link = document.createElement('a');
      link.href = url;
      if (name == null || name ==""){
        link.download =getFileNameFromUrl(surl)
      }else{
        link.download = name

      }
      document.body.appendChild(link);
      link.click();
  
      window.URL.revokeObjectURL(url);
      document.body.removeChild(link);
    } catch (error) {
      console.error('下载失败:', error);
      alert('下载失败: ' + error); // 弹出错误信息
    }
  
  }


 
  export const download = (fileName) => {
    const encodedFileName = encodeURIComponent(fileName);
    
    // 使用 axios 直接调用，而不是 request 封装
    return axios({
      url: API_CONFIG.downloadApi,
      method: 'GET',
      params: { fileName: encodedFileName },
      responseType: 'blob', // 重要：指定响应类型为 blob
      headers: {
        'Content-Type': 'application/json;charset=UTF-8'
      }
    });
  }
