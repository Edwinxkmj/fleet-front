<template>
  <div class="logo">
    <router-link :to="{name:'dashboard'}">
      <img src="@/assets/icon.png" alt="">
      <!-- <LogoSvg alt="logo" /> -->
      <h1 v-if="showTitle">{{ $t('title') }}</h1>
    </router-link>
  </div>
</template>

<script>
import LogoSvg from '@/assets/logo.svg?inline'

export default {
  name: 'Logo',
  components: {
    LogoSvg
  },
  props: {
    title: {
      type: String,
      default: '',
      required: false
    },
    showTitle: {
      type: Boolean,
      default: true,
      required: false
    }
  }
}
</script>
