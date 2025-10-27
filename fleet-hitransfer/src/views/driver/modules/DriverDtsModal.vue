<template>
  <a-modal
    :title="$t('book.bookingDts')"
    :width="640"
    :visible="visible"
    :confirmLoading="confirmLoading"
    @cancel="handleCancel"
  >
    <a-spin :spinning="confirmLoading">
      <a-form layout="inline">
        <a-row :gutter="48">
          <a-col :md="12" :sm="12">
            <a-form-item :label="$t('driver.realName')">{{ mdl.real_name }}</a-form-item>
          </a-col>
          <a-col :md="12" :sm="12">
            <a-form-item :label="$t('driver.englishName')">{{ mdl.english_name }}</a-form-item>
          </a-col>
          <a-col :md="12" :sm="12">
            <a-form-item :label="$t('driver.city')">{{ mdl.city_name }}</a-form-item>
          </a-col>
          <a-col :md="12" :sm="12">
            <a-form-item :label="$t('driver.serving')">{{ mdl.is_server_text }}</a-form-item>
          </a-col>
          <a-col :md="12" :sm="12">
            <a-form-item :label="$t('driver.wechat')">{{ mdl.wechat }}</a-form-item>
          </a-col>
          <a-col :md="12" :sm="12">
            <a-form-item :label="$t('driver.whatsapp')">{{ mdl.whatsapp }}</a-form-item>
          </a-col>
          <a-col :md="12" :sm="12">
            <a-form-item :label="$t('driver.phoneNum')">{{ mdl.area_code + ' ' + mdl.mobile }}</a-form-item>
          </a-col>
          <a-col :md="12" :sm="12" v-if="mdl.car">
            <a-form-item :label="$t('driver.brand')">{{ mdl.car.brand || '' }}</a-form-item>
          </a-col>
          <a-col :md="12" :sm="12" v-if="mdl.car">
            <a-form-item :label="$t('driver.model')">{{ mdl.car.model || ''}}</a-form-item>
          </a-col>
          <a-col :md="12" :sm="12" v-if="mdl.car">
            <a-form-item :label="$t('book.type')">{{ mdl.car.type || ''}}</a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-spin>
    <template slot="footer">
      <a-button key="cancel" @click="handleCancel">{{ $t('cancel') }}</a-button>
    </template>
  </a-modal>
</template>

<script>
import { getDriverDts } from '@/api/driver'

export default {
  name: 'DriverDtsModal',
  data() {
    return {
      visible: false,
      confirmLoading: false,
      mdl: {},
      form: this.$form.createForm(this)
    }
  },
  methods: {
    edit(record) {
      this.visible = true
      this.mdl = record
      getDriverDts({ id: record.id }, this.$i18n.locale).then(res => {
        this.mdl = res.data
      })
    },
    handleCancel() {
      this.visible = false
    }
  }
}
</script>
