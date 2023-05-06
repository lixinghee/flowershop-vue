<template>
  <div>
    <el-steps direction="vertical" :active="1" finish-status="success" simple>
      <el-step title="提交订单" />
      <el-step title="付款成功" :icon="Money"/>
      <el-step title="等待收货" :icon="Van" />
      <el-step title="已完成" :icon="Checked" />
    </el-steps>
  </div>
</template>

<script setup>
  import { Document,Money, Van , Checked } from '@element-plus/icons-vue'
</script>

<style scoped>

</style>
