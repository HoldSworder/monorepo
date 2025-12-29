<!--
 * @Date         : 2024-01-26 15:04:51
 * @Description  : 抽奖结果页
 * @Autor        : Qzr(z5021996@vip.qq.com)
 * @LastEditors  : Qzr(z5021996@vip.qq.com)
-->

<template>
  <div class="flex items-center justify-evenly h-80vh w-100%">
    <div class="flex items-center justify-evenly flex-col bg w-25vw rounded-20px h-100%">
      <el-text class="text-40px! c-#eb2537! font-bold">{{ configStore.current.prizesName }}</el-text>
      <div class="w-400px overflow-hidden">
        <img class="w-400px"
             :src="getssetImage(configStore.current.imgPath)">
      </div>
      <el-text class="text-40px! c-#040202!">
        本轮中奖人数
        <span class="c-#eb2537 font-bold">{{ configStore.current.prizesLength }}</span>
        人
      </el-text>
    </div>

    <div class="bg w-65vw rounded-20px h-100%">
      <div class="grid h-100%"
           :class="[
             configStore.current.jackpot.length === 10 ? 'cs10-box' : ''
           ]"
           :style="{
             'grid-template-columns': `repeat(${configStore.listRow}, minmax(0, 1fr))`
           }">
        <div v-for="(item, index) in configStore.current.jackpot"
             :key="index"
             class="flexD">
          <div class="card flexD"
               :class="{
                 'onlyone': configStore.current.jackpot.length === 1,
                 'cs10': configStore.current.jackpot.length === 10 || configStore.current.jackpot.length === 4 || configStore.current.jackpot.length === 2,
               }">
            <span class="c-#fff799 text-30px ">{{ item }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang='ts' setup>
import { useNumber } from '@/store/number'
import { useConfig } from '@/store/config'
import { getssetImage } from '@/utils'

const numberStore = useNumber()
const configStore = useConfig()


const numberArr = computed(() => {
  return numberStore[configStore.current.arrKey]
})

</script>

<style scoped lang='scss'>
.bg {
  background: $bg;
}

.card {
  width: 128px;
  height: 128px;
  background-image: url('@/assets/card.png');
  background-size: cover;
}

.onlyone {
  width: 450px;
  height: 450px;
  span {
    font-size: 90px;
  }
}

.cs10 {
  width: 230px;
  height: 230px;
  span {
    font-size: 45px;
  }
}

.cs10-box {
  padding: 100px 0;
  box-sizing: border-box;
}
</style>
