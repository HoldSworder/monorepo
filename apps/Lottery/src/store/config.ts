import { defineStore } from 'pinia'

const prizeConfig = [
  {
    name: '幸运初启',
    prizesLength: 50,
    prizesName: '小太阳取暖器',
    imgPath: '1.jpg',
    jackpot: []
  },
  {
    name: '惊喜连连',
    prizesLength: 50,
    prizesName: '小米除螨仪',
    imgPath: '2.jpg',
    jackpot: []
  },
  {
    name: '终极大奖',
    prizesLength: 1,
    prizesName: '2000元现金大奖',
    imgPath: 'wh_2000.jpg',
    jackpot: []
  },
  {
    name: '终极大奖',
    prizesLength: 1,
    prizesName: '3000元现金大奖',
    imgPath: 'wh_3000.jpg',
    jackpot: []
  },
  {
    name: '终极大奖',
    prizesLength: 1,
    prizesName: '5000元现金大奖',
    imgPath: 'wh_5000.jpg',
    jackpot: []
  }
]

interface ConfigState {
  showPrizes: boolean
  startScroll: boolean
  step: number
}

export const useConfig = defineStore({
  id: 'Config',
  state(): ConfigState {
    return {
      showPrizes: false,
      startScroll: false,
      step: 0,
    }
  },
  getters: {
    config(): any {
      return prizeConfig
    },
    current(): any {
      return this.config[this.step]
    },
    listRow(): number {
      if (this.current.prizesLength === 1) return 1
      return 10
    },
    allPrizes(): number {
      return this.config.reduce((pre: number, cur: any) => pre + cur.prizesLength, 0)
    },
    totalPeople(): number {
      return 780
    }
  },
  actions: {
    next() {
      this.step = this.step + 1
    }
  }
})
