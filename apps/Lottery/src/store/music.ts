import { defineStore } from 'pinia'

interface MusicState {
  audio: HTMLAudioElement | null
}

export const useMusic = defineStore({
  id: 'Music',
  state(): MusicState {
    return {
      audio: null
    }
  },
  getters: {
  },
  actions: {
    play() {
      this.audio?.play()
    },
    pause() {
      this.audio?.pause()
    }
  },
})
