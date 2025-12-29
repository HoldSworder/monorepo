<!--
 * @Date         : 2024-01-26 16:43:37
 * @Description  :
 * @Autor        : Qzr(z5021996@vip.qq.com)
 * @LastEditors  : Qzr(z5021996@vip.qq.com)
-->

<template>
  <div>
    <el-button v-if="step === 1"
               type="warning"
               class="w-300px h-60px!"
               @click="start">
      <span round
            class="text-30px">立即抽奖!</span>
    </el-button>

    <el-button v-if="step === 2"
               type="success"
               class="w-300px h-60px!"
               @click="stop">
      <span round
            class="text-30px">开奖</span>
    </el-button>

    <el-button v-if="step === 3 && (configStore.step < configStore.config.length - 1)"
               type="primary"
               class="w-300px h-60px!"
               @click="next">
      <span round
            class="text-30px">开启下轮抽奖</span>
    </el-button>
  </div>
</template>

<script lang='ts' setup>
import { useConfig } from '@/store/config'
import { useMusic } from '@/store/music'

const configStore = useConfig()
const musicStore = useMusic()

const step = ref(1)

function start() {
  musicStore.play()
  configStore.startScroll = true
  step.value = 2
}

function stop() {
  musicStore.pause()
  configStore.startScroll = false
  if (configStore.step < configStore.config.length) {
    step.value = 3
  } else {
    step.value = 4
  }
  configStore.showPrizes = true
}

function next() {
  step.value = 1
  configStore.showPrizes = false
  configStore.next()
}
</script>

<style scoped lang='scss'>

</style>
