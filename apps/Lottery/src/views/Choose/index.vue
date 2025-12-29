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
               @click="goWh">武汉</el-button>
    <el-button class="w-200px! h-200px! text-30px!"
               type="warning"
               @click="goCs">长沙</el-button>
  </div>
</template>

<script lang='ts' setup>
import { useRouter } from 'vue-router'
import { useConfig } from '@/store/config'

const router = useRouter()

function goWh() {
  useConfig().city = 'wh'
  router.push('/home')
}

function goCs() {
  useConfig().city = 'cs'
  router.push('/home')
}
</script>

<style scoped lang='scss'>

</style>
