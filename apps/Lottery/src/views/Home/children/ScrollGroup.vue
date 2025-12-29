<!--
 * @Date         : 2024-01-26 13:51:55
 * @Description  :
 * @Autor        : Qzr(z5021996@vip.qq.com)
 * @LastEditors  : Qzr(z5021996@vip.qq.com)
-->

<template>
  <div>
    <div class="scroll-box w-80vw h-70vh flexD rounded-20px">
      <div class="flex items-center justify-between w-70vw h-100%">
        <Scroll v-for="(item, index) in 10"
                :key="index" />
      </div>
    </div>
  </div>
</template>

<script lang='ts' setup>
import Scroll from '../components/Scroll.vue'
import { useConfig } from '@/store/config'

const configStore = useConfig()

</script>

<style scoped lang='scss'>
.scroll-box {
  background: $bg;
}
</style>
