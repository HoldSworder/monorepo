<!--
 * @Date         : 2024-01-26 17:42:02
 * @Description  :
 * @Autor        : Qzr(z5021996@vip.qq.com)
 * @LastEditors  : Qzr(z5021996@vip.qq.com)
-->

<template>
  <div>
    <audio ref="AudioRef"
           :src="music"
           loop />
  </div>
</template>

<script lang='ts' setup>
import music from '@/assets/Uptown Funk.mp3?url'
import { useMusic } from '@/store/music'

const AudioRef = ref()

onMounted(() => {
  nextTick(() => {
    useMusic().audio = AudioRef.value
  })
})
</script>

<style scoped lang='scss'>

</style>
