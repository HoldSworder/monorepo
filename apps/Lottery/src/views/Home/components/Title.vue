<!--
 * @Date         : 2024-01-26 11:21:36
 * @Description  :
 * @Autor        : Qzr(z5021996@vip.qq.com)
 * @LastEditors  : Qzr(z5021996@vip.qq.com)
-->

<template>
  <div>
    <div class="py-10px px-50px  title flexD">
      <span class="text-50px c-#fa541c font-bold">{{ configStore.current.name }}</span>
    </div>
  </div>
</template>

<script lang='ts' setup>
import { useConfig } from '@/store/config'

const configStore = useConfig()
</script>

<style scoped lang='scss'>
.title {
  background-color: $bg;
  border-radius: 30px;
}
</style>
