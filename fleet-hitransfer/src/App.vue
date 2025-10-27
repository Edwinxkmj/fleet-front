<template>
  <a-locale-provider :locale="locale">
    <div id="app">
      <router-view v-if="isRouterAlive" />
    </div>
  </a-locale-provider>
</template>

<script>
import zhCN from 'ant-design-vue/lib/locale-provider/zh_CN'
import enUS from 'ant-design-vue/lib/locale-provider/en_US'
import { AppDeviceEnquire } from '@/utils/mixin'
import { deviceEnquire, DEVICE_TYPE } from '@/utils/device'

export default {
  provide() {
    return {
      reload: this.reload
    }
  },
  mixins: [AppDeviceEnquire],
  data() {
    return {
      locale: zhCN,
      isRouterAlive: true
    }
  },
  methods: {
    reload() {
      this.$i18n.locale === 'en-us' ? (this.locale = enUS) : (this.locale = zhCN)
      this.isRouterAlive = false
      this.$nextTick(function() {
        this.isRouterAlive = true
      })
    }
  },
  mounted() {
    this.$i18n.locale = localStorage.getItem('lang') || 'zh-cn'
    this.$i18n.locale === 'en-us' ? (this.locale = enUS) : (this.locale = zhCN)
    const { $store } = this
    deviceEnquire(deviceType => {
      switch (deviceType) {
        case DEVICE_TYPE.DESKTOP:
          $store.commit('TOGGLE_DEVICE', 'desktop')
          $store.dispatch('setSidebar', true)
          break
        case DEVICE_TYPE.TABLET:
          $store.commit('TOGGLE_DEVICE', 'tablet')
          $store.dispatch('setSidebar', false)
          break
        case DEVICE_TYPE.MOBILE:
        default:
          $store.commit('TOGGLE_DEVICE', 'mobile')
          $store.dispatch('setSidebar', true)
          break
      }
    })
  }
}
</script>
<style>
#app {
  height: 100%;
}
</style>
