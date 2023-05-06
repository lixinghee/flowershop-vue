<template>
  <div>
    <el-steps direction="vertical" :active="4" finish-status="success" simple>
      <el-step title="提交订单" />
      <el-step title="付款成功" />
      <el-step title="等待收货" />
      <el-step title="已完成" />
    </el-steps>
  </div>
</template>

<script setup>
</script>

<style scoped>

</style>
