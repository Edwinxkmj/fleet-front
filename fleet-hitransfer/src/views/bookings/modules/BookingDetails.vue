<template>
  <a-modal
    :title="$t('book.bookingDts')"
    :width="640"
    :visible="visible"
    @cancel="handleCancel"
  >
    <a-spin :spinning="confirmLoading">
      <a-form layout="inline">
        <a-row :gutter="48">
          <a-col :md="24" :sm="24">
            <a-form-item :label="$t('book.type')">{{ mdl.type }}</a-form-item>
          </a-col>
          <a-col :md="24" :sm="24">
            <a-form-item :label="$t('book.driverOrderNo')">{{ mdl.out_trade_no }}</a-form-item>
          </a-col>
          <!-- <a-col :md="24" :sm="24">
            <a-form-item :label="$t('book.customerOrderNo')">{{ mdl.client_trade_no }}</a-form-item>
          </a-col> -->
          <a-col :md="12" :sm="12">
            <a-form-item :label="$t('book.country')">{{ mdl.country }}</a-form-item>
          </a-col>
          <a-col :md="12" :sm="12">
            <a-form-item :label="$t('book.city')">{{ mdl.city }}</a-form-item>
          </a-col>
          <a-col :md="12" :sm="12">
            <a-form-item :label="$t('book.status')">{{ mdl.status_text }}</a-form-item>
          </a-col>
          <a-col :md="12" :sm="12">
            <a-form-item :label="$t('book.useTime')">{{ mdl.use_time }}</a-form-item>
          </a-col>
          <a-col :md="12" :sm="12">
            <a-form-item
              :label="$t('book.passengers')"
            >{{$t('book.adult')}} * {{mdl.adults}} , {{$t('book.children')}} * {{mdl.child}}</a-form-item>
          </a-col>
          <a-col :md="12" :sm="12">
            <a-form-item :label="$t('book.price')">{{ mdl.price }}</a-form-item>
          </a-col>
          <a-col :md="12" :sm="12">
            <a-form-item :label="$t('driver.brand')">{{ mdl.car_plate }}</a-form-item>
          </a-col>
          <a-col :md="12" :sm="12">
            <a-form-item :label="$t('driver.model')">{{ mdl.car }}</a-form-item>
          </a-col>
          <a-col :md="12" :sm="12">
            <a-form-item :label="$t('book.airportCode')">{{ mdl.airport_code }}</a-form-item>
          </a-col>
          <a-col :md="24" :sm="24">
            <a-form-item :label="$t('book.bookingRemarks')">{{ mdl.remark }}</a-form-item>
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
import pick from 'lodash.pick'

export default {
  name: 'BookingDtsModal',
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
      const {
        form: { setFieldsValue }
      } = this
      this.$nextTick(() => {
        setFieldsValue(pick(record, []))
      })
    },
    handleCancel() {
      // clear form & currentStep
      this.visible = false
    }
  }
}
</script>
