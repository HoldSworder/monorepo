import { defineStore } from 'pinia'
import { useConfig } from './config'
import namesData from '@/const/names.json'

interface NumberState {
  pool: string[]
}

export const useNumber = defineStore({
  id: 'Number',
  state(): NumberState {
    return {
      pool: [...namesData.names],
    }
  },
  getters: {
  },
  actions: {
    lottery() {
      const config = useConfig()
      const target: string[] = []
      const pool = [...this.pool]
      while (target.length < config.allPrizes) {
        const index = Math.round(Math.random() * (pool.length - 1))
        target.push(pool[index])
        pool.splice(index, 1)
      }

      config.config.forEach((item: any) => {
        item.jackpot = target.splice(0, item.prizesLength)
      })
      console.log(config.config)
    }
  },
})
