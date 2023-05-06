# :cherry_blossom: 鲜花舍vue2.0-vue3.0 改造(前端)版本

## ✨ 说明
    1.该项目是一个vue3脚手架的静态网站 暂时没时间搭建后端(springboot)
    2.集成了axios 和 vuex 和route 进行了简单封装
    3.使用了sass作为样式 目前已经重构
    4.所有静态页面均已完成 有些页面暂时没有添加至路由 可尝试自己添加
    5.可自己修改样式 sass只用了简单的嵌套
## 项目结构一览
    --src
        --api 统一封装axios请求地址 方法 实例放在这里
        --assets 静态资源文件    
        --components 一些公用的组件 不用放在路由配置的vue.js
        --router 路由封装配置的js文件
        --store vuex管理状态js文件放置
        --views 主要视图 包含各种首页等需要路由配置的各种vue.js
## 📦 安装
第一步:克隆此项目到本地
```bash
$ git clone https://gitee.com/lixinghee/flowershop-pc-admin-vue3.git     
```
第二步: 
```bash
  npm install
# yarn install 
```
第三步:
```bash
  npm run serve
```
浏览器输入localhost:8080 即可使用~
## 🔨可能出现的问题
在运行npm install 时可能会出现安装失败 
检查你的node-sass 和 sass-loader 版本是否与你自己的node版本相对应
卸载sass后重新npm install sass-loader@'指定版本'
    
    npm install sass-loader@4.12.0

如遇到download问题 可以尝试以下命令

    npm i node-sass --sass_binary_site=https://npm.taobao.org/mirrors/node-sass/

[可参考的博客](https://blog.csdn.net/lu123ying/article/details/126060689)
    
    
## 📣技术相关
<p align="center"><a href="https://vuejs.org" target="_blank" rel="noopener noreferrer">
    <img width="100" src="https://vuejs.org/images/logo.png" alt="Vue logo"></a>
</p>
<p align="center">
    <img width="200px" src="https://user-images.githubusercontent.com/10731096/95823103-9ce15780-0d5f-11eb-8010-1bd1b5910d4f.png">
</p>
<p align="center">
    <img width="200px" src="https://www.sass.hk/images/sass.png">
</p>
<p align="center">
    <img width="200px" src="https://www-static.qbox.me/_next/static/media/logo.0fc18feaa621d2068a7180631f742256.jpg">
</p>
    
## 💌 项目图片(个人中心的个人信息页面)
![个人信息](https://gitee.com/lixinghee/flowershop-pc-admin-vue3/raw/master/public/userinfo.png)

## 项目演示地址
[鲜花舍](http://flowershop.pc.meimeng.ml/index.html)
## 👤 作者
[**@lixinghee**](https://gitee.com/lixinghee)
[**技术支持 美梦**](https://gitee.com/huihui04)


