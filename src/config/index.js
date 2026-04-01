

// 根据不同环境配置不同的url
export const USERLIST = import.meta.env.VITE_USERLIST_URL
export const BASE_URL = import.meta.env.VITE_BASE_URL
// export const WSS_URL_TASK = import.meta.env.VITE_WSS+'/api/rdcrservice/task/wss'
 


const ishttps = 'https:' == document.location.protocol ? true : false;
var isUrl = 'http://'
if (ishttps) {
  isUrl = 'https://'
} else {
  isUrl = 'http://'
}
var G_SHTTPS = isUrl


console.log("所有环境变量", import.meta.env);
console.log("VITE_BASE_URL值", import.meta.env.VITE_BASE_URL);

export const CONFIG = {
  TOKEN_NAME: "token",
  TOKEN_HEADER_NAME: "Authorization",
  // WSS_URL_TASK:WSS_URL_TASK,
}

export const API_CONFIG = {
  // 用户
//首页
adminApi: BASE_URL + "/api/test/admin",
 
admincheckApi: BASE_URL + "/api/test/admincheck",
classaddApi: BASE_URL + "/api/test/classadd",
classcheckApi: BASE_URL + "/api/test/classcheck",
admincheckallApi: BASE_URL + "/api/test/admincheckall",
classdeleApi: BASE_URL + "/api/test/classdele",
classaddziApi: BASE_URL + "/api/test/classaddzi",
classcheckziApi: BASE_URL + "/api/test/classcheckzi",
classcheckidApi: BASE_URL + "/api/test/classcheckid",
classzideleApi: BASE_URL + "/api/test/classzidele",
classzhuidApi: BASE_URL + "/api/test/classzhuid",
FileUploaderApi: BASE_URL + "files/FileUploader",
getdepartmentlistApi: BASE_URL + "/api/test/getde",
// 图片管理相关API
uploadImageApi: BASE_URL + "/files/uploadImage",
imageListApi: BASE_URL + "/files/images",
imageDetailApi: (filename) => `${BASE_URL}/files/image/${filename}`,
batchDeleteImagesApi: BASE_URL + "/files/images",
classalldeleApi: BASE_URL + "/api/test/classalldele",
addcheckimageApi: BASE_URL + "/api/test/addcheckimage",
imageListApi: BASE_URL + "/addtestcheckimage",
getimageListApi: BASE_URL + "/getimagelist/getimagelist",
downloadApi: BASE_URL + "/files/download",
}
console.log ("API_CONFIG",API_CONFIG.uploadImageApi)
export const DEFAULT_PRIMARY = "#409EFF";

// 其他可能需要的配置
export const LAYOUTS = ["vertical", "classic", "transverse", "columns"];
export const ASSEMBLY_SIZES = ["large", "default", "small"];

export default {
  DEFAULT_PRIMARY,
  LAYOUTS,
  ASSEMBLY_SIZES
};

