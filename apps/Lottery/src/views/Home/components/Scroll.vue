<!--
 * @Date         : 2024-01-26 11:47:37
 * @Description  :
 * @Autor        : Qzr(z5021996@vip.qq.com)
 * @LastEditors  : Qzr(z5021996@vip.qq.com)
-->

<template>
  <div class="overflow-hidden relative h-100%"
       :style="{ width: `${iconW}px`, height: `${initTop}px` }">
    <div class="absolute scroll-box"
         :style="{
           height: `${boxH}px`,
           width: `${iconW}px`
         }">
      <div v-for="(item, index) in 10"
           :key="index"
           class="w-128px h-128px">

        <div class="w-128px h-128px card flexD">
          <span class="c-#fff799 text-30px">{{ count[index] }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang='ts' setup>
import { useConfig } from '@/store/config'

const configStore = useConfig()

const iconW = 128
const boxH = ref(128 * 10)
const initTop = ref(128 * 5)

const top = ref(`-${initTop.value}px`)
const stop = ref(false)

const speed = ref(8)
const speedList = [8, 10, 12]

function scroll() {
  const topVal = parseInt(top.value)
  if (topVal > -30 || stop.value) {
    // top.value = `-${initTop.value}px`
    top.value = `-${initTop.value - topVal - speed.value}px`
  } else {
    top.value = topVal + speed.value + 'px'
  }

  if (!stop.value) {
    requestAnimationFrame(scroll)
  }
}

function reset() {
  stop.value = true
}

function start() {
  calcSpeed()
  stop.value = false
  scroll()
}

function calcSpeed() {
  const speedIndex = Math.round(Math.random() * (speedList.length - 1))
  speed.value = speedList[speedIndex]
}

watch(() => configStore.startScroll, newV => {
  if (newV) start()
  else reset()
})


const count = ref<number[]>(Array(10).fill(0))
let intervaler

onMounted(() => {
  intervaler = setInterval(() => {
    count.value.forEach((item, index) => {
      count.value[index] = Math.round(Math.random() * 600)
    })
  }, 1000)
})

onBeforeUnmount(() => {
  if (intervaler) {
    clearInterval(intervaler)
    intervaler = null
  }
})
</script>

<style scoped lang='scss'>
.scroll-box {
  top: v-bind(top);
}

.card {
  background-image: url('@/assets/card.png');
  background-size: cover;
}
</style>
