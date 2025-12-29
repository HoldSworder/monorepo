<!--
 * @Date         : 2024-12-18 18:46:17
 * @Description  :
 * @Autor        : Qzr(z5021996@vip.qq.com)
 * @LastEditors  : Qzr(z5021996@vip.qq.com)
-->

<template>
  <div class="flexD h-100vh">
    <el-button type="primary"
               class="w-200px! h-200px! text-30px!"
               @click="goHome">进入抽奖</el-button>
  </div>
</template>

<script lang='ts' setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function goHome() {
  router.push('/home')
}
</script>

<style scoped lang='scss'>

</style>
