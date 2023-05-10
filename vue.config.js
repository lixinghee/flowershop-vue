const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  // pluginOptions: {
  //   'style-resources-loader': {
  //     preProcessor: 'scss',
  //     patterns: []
  //   }
  // }

  //前端跨域代理
  // devServer: {
  //   open: true,
  //   port: 8080,
  //   proxy: {
  //     '/apis': {
  //       target: 'http://localhost:8084/api/',  // target host
  //       ws: true,  // proxy websockets
  //       changeOrigin: true,  // needed for virtual hosted sites
  //       pathRewrite: {
  //         '^/apis': ''  // rewrite path
  //       }
  //     },
  //   }
  // },
  publicPath: './',
})
