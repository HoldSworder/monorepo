import { defineStore } from 'pinia'

const whConfig = [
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

const csConfig = [
  {
    name: '幸运初启',
    prizesLength: 10,
    prizesName: '小太阳取暖器',
    imgPath: '1.jpg',
    jackpot: []
  },
  {
    name: '惊喜连连',
    prizesLength: 10,
    prizesName: '小米除螨仪',
    imgPath: '2.jpg',
    jackpot: []
  },
  {
    name: '终极大奖',
    prizesLength: 4,
    prizesName: '100元现金大奖',
    imgPath: 'cs_100.png',
    jackpot: []
  },
  {
    name: '终极大奖',
    prizesLength: 2,
    prizesName: '200元现金大奖',
    imgPath: 'cs_200.png',
    jackpot: []
  },
  {
    name: '终极大奖',
    prizesLength: 1,
    prizesName: '1000元现金大奖',
    imgPath: 'cs_1000.png',
    jackpot: []
  }
]

interface ConfigState {
  city: 'wh' | 'cs'
  showPrizes: boolean
  startScroll: boolean
  step: number
}

export const useConfig = defineStore({
  id: 'Config',
  state(): ConfigState {
    return {
      city: 'wh',
      showPrizes: false,
      startScroll: false,
      step: 0,
    }
  },
  getters: {
    config(state): any {
      return this.city === 'wh' ? whConfig : csConfig
    },
    current(state): any {
      return this.config[this.step]
    },
    listRow(state: ConfigState): number {
      if (this.current.prizesLength === 4 || this.current.prizesLength === 2) return 2
      else if (this.current.prizesLength === 1) return 1
      else if (this.current.prizesLength === 10) return 5
      else return 10
    },
    allPrizes(state: ConfigState): number { // 总奖励数目
      return this.config.reduce((pre: number, cur: any) => pre + cur.prizesLength, 0)
    },
    totalPeople(state): number {  // 总人数
      return this.city === 'wh' ? 780 : 90
    }
  },
  actions: {
    next() {
      this.step = this.step + 1
    }
  }
})
