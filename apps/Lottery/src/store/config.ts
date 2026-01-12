import { defineStore } from 'pinia'
import namesData from '@/const/names.json'

const prizeConfig = [
  {
    name: '幸运初启',
    prizesLength: 30,
    prizesName: '迪卡侬双肩包&洋葱定制行李牌',
    imgPath: 'round1.jpg',
    jackpot: []
  },
  {
    name: '惊喜连连',
    prizesLength: 6,
    prizesName: '222元现金券',
    imgPath: 'round2.png',
    jackpot: []
  },
  {
    name: '三阳开泰',
    prizesLength: 50,
    prizesName: '冬季温暖加热披肩',
    imgPath: 'round3.jpg',
    jackpot: []
  },
  {
    name: '鸿运当头',
    prizesLength: 5,
    prizesName: '666元现金券',
    imgPath: 'round4.png',
    jackpot: []
  },
  {
    name: '一马当先',
    prizesLength: 5,
    prizesName: '888元现金券',
    imgPath: 'round5.png',
    jackpot: []
  },
  {
    name: '六六大顺',
    prizesLength: 2,
    prizesName: '1111元现金券',
    imgPath: 'round6.png',
    jackpot: []
  },
  {
    name: '吉星高照',
    prizesLength: 2,
    prizesName: '2026元现金券',
    imgPath: 'round7.png',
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
      return namesData.names.length
    }
  },
  actions: {
    next() {
      this.step = this.step + 1
    }
  }
})
