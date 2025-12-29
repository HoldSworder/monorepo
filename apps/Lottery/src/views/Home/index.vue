<!--
 * @Date         : 2023-11-10 14:30:15
 * @Description  : home
 * @Autor        : Qzr(z5021996@vip.qq.com)
 * @LastEditors  : Qzr(z5021996@vip.qq.com)
-->

<template>
  <div class="lottery-container flex items-center justify-evenly flex-col h-100vh"
       :style="{'background-image': `url(${getAssetsImg(configStore.city === 'wh' ? 'wh_bg.jpg' : 'cs_bg.jpg')})`}">
    <Transition name="slide-left"
                appear
                mode="out-in">
      <Prizes v-if="configStore.showPrizes" />
      <Lottery v-else />
    </Transition>

    <Control />
    <Music />
  </div>
</template>

<script lang='ts' setup>
import Lottery from './children/Lottery.vue'
import Prizes from './children/Prizes.vue'
import Control from './components/Control.vue'
import Music from './components/Music.vue'

import { useNumber } from '@/store/number'
import { useConfig } from '@/store/config'

import { getAssetsImg } from '@/utils'

useNumber().lottery()
const configStore = useConfig()
</script>

<style scoped lang='scss'>
.lottery-container {
  // background-image: url('@/assets/wh_bg.jpg');
  background-repeat: no-repeat;
  background-size: cover;
  height: 100vh;
  width: 100vw;
}

.slide-left-enter-from {
  transform: translateX(-20px);
  opacity: 0;
}

.slide-left-enter-to {
  transform: translateX(0px);
}

.slide-left-leave-from {
  transform: translateX(0);
}

.slide-left-leave-to {
  transform: translateX(20px);
  opacity: 0;
}

.slide-left-enter-active,
.slide-left-leave-active {
  transition: all 0.3s;
}
</style>
