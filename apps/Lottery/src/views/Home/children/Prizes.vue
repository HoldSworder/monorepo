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
      <div class="overflow-hidden"
           :class="isHorizontalImg ? 'w-90%' : 'w-70%'">
        <img class="w-100%"
             :src="getssetImage(configStore.current.imgPath)">
      </div>
      <el-text class="text-40px! c-#040202!">
        本轮中奖人数
        <span class="c-#eb2537 font-bold">{{ configStore.current.prizesLength }}</span>
        人
      </el-text>
    </div>

    <div class="bg w-65vw rounded-20px h-100% flexD">
      <div class="flex flex-wrap justify-center content-center h-100% w-100%"
           :class="gapClass">
        <div v-for="(item, index) in configStore.current.jackpot"
             :key="index"
             class="flexD"
             :class="itemMinWidthClass">
          <div class="card flexD"
               :class="cardClass">
            <span class="c-#fff799"
                  :class="textClass">{{ item }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang='ts' setup>
import { useConfig } from '@/store/config'
import { getssetImage } from '@/utils'

const configStore = useConfig()

const prizeCount = computed(() => configStore.current.prizesLength)

const isHorizontalImg = computed(() => {
  return configStore.current.imgPath.endsWith('.png')
})

/**
 * 间距样式类
 */
const gapClass = computed(() => {
  const count = prizeCount.value
  if (count <= 2) return 'gap-8'
  if (count <= 6) return 'gap-6'
  if (count <= 10) return 'gap-4'
  return 'gap-2'
})

/**
 * 卡片项最小宽度类
 * 通过设置 min-width 控制每行卡片数量
 * 同时让每行居中对齐
 */
const itemMinWidthClass = computed(() => {
  const count = prizeCount.value
  // 2人: 每项最小宽度 > 50%，确保每行最多2个
  if (count <= 2) return 'min-w-[45%]'
  // 3-6人: 每项最小宽度 > 33%，确保每行最多3个
  if (count <= 6) return 'min-w-[30%]'
  // 7-10人: 每项最小宽度 > 20%，确保每行最多5个
  if (count <= 10) return 'min-w-[18%]'
  // 10+人: 每项最小宽度 > 10%，确保每行最多10个
  return 'min-w-[9%]'
})

const cardClass = computed(() => {
  const count = prizeCount.value
  if (count <= 2) return 'card-xl'
  if (count <= 6) return 'card-lg'
  if (count <= 10) return 'card-md'
  return 'card-sm'
})

const textClass = computed(() => {
  const count = prizeCount.value
  if (count <= 2) return 'text-48px'
  if (count <= 6) return 'text-36px'
  if (count <= 10) return 'text-28px'
  return 'text-18px'
})
</script>

<style scoped lang='scss'>
.bg {
  background: $bg;
}

.card {
  background-image: url('@/assets/card.png');
  background-size: cover;
}

.card-sm {
  width: 128px;
  height: 128px;
}

.card-md {
  width: 180px;
  height: 180px;
}

.card-lg {
  width: 240px;
  height: 240px;
}

.card-xl {
  width: 320px;
  height: 320px;
}
</style>
