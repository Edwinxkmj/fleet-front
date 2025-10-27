<template>
  <a-modal
    :title="$t('car.vehicleDetails')"
    :width="640"
    :visible="visible"
    :confirmLoading="confirmLoading"
    @cancel="handleCancel"
  >
    <a-spin :spinning="confirmLoading">
      <a-form layout="inline">
        <a-row :gutter="48">
          <a-col :md="12" :sm="12">
            <a-form-item :label="$t('driver.brand')">{{ mdl.car_brand }}</a-form-item>
          </a-col>
          <a-col :md="12" :sm="12">
            <a-form-item :label="$t('driver.model')">{{ mdl.car_model }}</a-form-item>
          </a-col>
          <a-col :md="24" :sm="24">
            <a-form-item :label="$t('car.type')">{{ mdl.type }}</a-form-item>
          </a-col>
          <a-col :md="12" :sm="12">
            <a-form-item :label="$t('car.frontPhoto')">
              <img style="width: 80px; height: 80px；" @click="showBigImg(mdl.front_img_path)" :src="mdl.front_img_path" alt="" />
            </a-form-item>
          </a-col>
          <a-col :md="12" :sm="12">
            <a-form-item :label="$t('car.sidePhoto')">
              <img style="width: 80px; height: 80px；" @click="showBigImg(mdl.side_img_path)" :src="mdl.side_img_path" alt="" />
            </a-form-item>
          </a-col>
          <a-col :md="12" :sm="12">
            <a-form-item :label="$t('car.interiorPhotos')">
              <img style="width: 80px; height: 80px；" @click="showBigImg(mdl.interior_img_path)" :src="mdl.interior_img_path" alt="" />
            </a-form-item>
          </a-col>
          <a-col :md="12" :sm="12">
            <a-form-item :label="$t('car.insurancePhoto')">
              <img style="width: 80px; height: 80px；" @click="showBigImg(mdl.insurance_img_path)" :src="mdl.insurance_img_path" alt="" />
            </a-form-item>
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
import { getVehicleDts } from '@/api/vehicle'

export default {
  name: 'VehicleDtsModal',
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
      getVehicleDts({ id: record.id }, this.$i18n.locale).then(res => {
        this.mdl = res.data
      })
    },
    handleCancel() {
      this.visible = false
    },
    showBigImg(src) {
      window.open(src, '_black')
    }
  }
}
</script>
