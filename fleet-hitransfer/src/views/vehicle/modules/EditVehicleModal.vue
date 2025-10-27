<template>
  <a-modal
    :title="$t('car.editVehicle')"
    :width="640"
    :visible="visible"
    :confirmLoading="confirmLoading"
    @ok="handleSubmit"
    @cancel="handleCancel"
  >
    <a-spin :spinning="confirmLoading">
      <a-form :form="form">
        <a-form-item :label="$t('driver.model')" :labelCol="labelCol" :wrapperCol="wrapperCol">
          <a-select
            v-decorator="['car_model_id',{initialValue: carModelId, rules: [{ required: true }] } ]"
            :filterOption="filterOption"
            showSearch
          >
            <a-select-option
              v-for="item in car.brand"
              :key="item.make_id"
              :value="item.make_id"
            >{{item.make}}</a-select-option>
          </a-select>
        </a-form-item>

        <a-form-item :label="$t('car.type')" :labelCol="labelCol" :wrapperCol="wrapperCol">
          <a-select @change="handleCarType" v-decorator="['type_id', {initialValue: carType, rules: [{required: true}]}]">
            <a-select-option v-for="item in car.cars" :key="item.id" :value="item.id">{{item.name}}</a-select-option>
          </a-select>
        </a-form-item>

        <a-form-item :label="$t('car.seat')" :labelCol="labelCol" :wrapperCol="wrapperCol">
          <a-input v-decorator="['seats', {initialValue: seat, rules: [{required: true}]}]" />
        </a-form-item>

        <a-form-item
          :label="$t('car.manufactureTime')"
          :labelCol="labelCol"
          :wrapperCol="wrapperCol"
        >
          <a-date-picker
            style="width: 100%"
            v-decorator="['manufacture_date', {initialValue: manufactureDate, rules: [{required: true}]}]"
          />
        </a-form-item>

        <a-form-item :label="$t('car.plateNumbers')" :labelCol="labelCol" :wrapperCol="wrapperCol">
          <a-input v-decorator="['plate', {initialValue: plate, rules: [{required: true}]}]" />
        </a-form-item>

        <a-row :gutter="48">
          <a-col :md="5" :sm="5">
            <a-form-item :label="$t('car.frontPhoto')">
              <a-upload
                listType="picture-card"
                class="avatar-uploader"
                method="post"
                :headers="headers"
                :showUploadList="false"
                :action="uploadUrl"
                :beforeUpload="beforeUpload"
                @change="frontImgFn"
              >
                <img
                  v-if="upload.frontImg"
                  style="width: 100px; height: 100px；"
                  :src="upload.frontImg"
                  alt="avatar"
                />
                <div v-else>
                  <a-icon :type="upload.frontImgLoading ? 'loading' : 'plus'" />
                  <div class="ant-upload-text">Upload</div>
                </div>
              </a-upload>
            </a-form-item>
          </a-col>

          <a-col :md="5" :sm="5">
            <a-form-item :label="$t('car.sidePhoto')">
              <a-upload
                listType="picture-card"
                class="avatar-uploader"
                method="post"
                :headers="headers"
                :showUploadList="false"
                :action="uploadUrl"
                :beforeUpload="beforeUpload"
                @change="sideImgFn"
              >
                <img
                  v-if="upload.sideImg"
                  style="width: 100px; height: 100px；"
                  :src="upload.sideImg"
                  alt="avatar"
                />
                <div v-else>
                  <a-icon :type="upload.sideImgLoading ? 'loading' : 'plus'" />
                  <div class="ant-upload-text">Upload</div>
                </div>
              </a-upload>
            </a-form-item>
          </a-col>

          <a-col :md="5" :sm="5">
            <a-form-item :label="$t('car.interiorPhotos')">
              <a-upload
                listType="picture-card"
                class="avatar-uploader"
                method="post"
                :headers="headers"
                :showUploadList="false"
                :action="uploadUrl"
                :beforeUpload="beforeUpload"
                @change="interiorImgFn"
              >
                <img
                  v-if="upload.interiorImg"
                  style="width: 100px; height: 100px；"
                  :src="upload.interiorImg"
                  alt="avatar"
                />
                <div v-else>
                  <a-icon :type="upload.interiorImgLoading ? 'loading' : 'plus'" />
                  <div class="ant-upload-text">Upload</div>
                </div>
              </a-upload>
            </a-form-item>
          </a-col>

          <a-col :md="5" :sm="5">
            <a-form-item :label="$t('car.insurancePhoto')">
              <a-upload
                listType="picture-card"
                class="avatar-uploader"
                method="post"
                :headers="headers"
                :showUploadList="false"
                :action="uploadUrl"
                :beforeUpload="beforeUpload"
                @change="insuranceImgFn"
              >
                <img
                  v-if="upload.insuranceImg"
                  style="width: 100px; height: 100px；"
                  :src="upload.insuranceImg"
                  alt="avatar"
                />
                <div v-else>
                  <a-icon :type="upload.insuranceImgLoading ? 'loading' : 'plus'" />
                  <div class="ant-upload-text">Upload</div>
                </div>
              </a-upload>
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-spin>
  </a-modal>
</template>

<script>
import Vue from 'vue'
import moment from 'moment'
import { getCarEdit, saveCarEdit } from '@/api/vehicle'
import { baseURL } from '@/utils/request'
import { ACCESS_TOKEN } from '@/store/mutation-types'

function getBase64(img, callback) {
  const reader = new FileReader()
  reader.addEventListener('load', () => callback(reader.result))
  reader.readAsDataURL(img)
}
export default {
  data() {
    return {
      labelCol: {
        xs: { span: 24 },
        sm: { span: 6 }
      },
      wrapperCol: {
        xs: { span: 24 },
        sm: { span: 13 }
      },
      car: [],
      visible: false,
      confirmLoading: false,
      seat: '',
      carType: '',
      carModelId: '',
      plate: '',

      form: this.$form.createForm(this),
      upload: {
        frontImgLoading: false,
        sideImgLoading: false,
        interiorImgLoading: false,
        insuranceImgLoading: false
      },
      manufactureDate: '',
      uploadIds: {},
      uploadUrl: '',
      headers: {}
    }
  },
  created() {},
  methods: {
    edit(record) {
      this.visible = true
      const lang = this.$i18n.locale === 'en-us' ? 'en' : 'zh'
      this.uploadUrl = baseURL + lang + '/tools/upload'
      this.headers['Authorization'] = Vue.ls.get(ACCESS_TOKEN)
      this.uploadIds.id = record.id
      this.plate = record.plate

      this.getCarData(record)
    },
    getCarData(record) {
      getCarEdit({ id: record.id }, this.$i18n.locale).then(res => {
        const info = res.data.info
        this.car = res.data
        this.seat = record.seats
        this.carType = info.type_id
        this.manufactureDate = moment(record.manufacture_date)
        this.carModelId = info.car_brand_id
        this.upload.frontImg = info.front_img_path
        this.upload.sideImg = info.side_img_path
        this.upload.interiorImg = info.interior_img_path
        this.upload.insuranceImg = info.insurance_img_path
        this.uploadIds.front_img_id = info.front_img_id
        this.uploadIds.side_img_id = info.side_img_id
        this.uploadIds.interior_img_id = info.interior_img_id
        this.uploadIds.insurance_img_id = info.insurance_img_id
      })
    },
    handleCarType(value) {
      const car = this.car.cars.filter(item => item.id === value)
      this.seat = car[0].seats
    },
    filterOption(input, option) {
      return option.componentOptions.children[0].text.toLowerCase().indexOf(input.toLowerCase()) >= 0
    },
    handleSubmit() {
      const {
        form: { validateFields }
      } = this
      this.confirmLoading = true
      validateFields((errors, values) => {
        if (!errors) {
          values.manufacture_date = moment(values.manufacture_date).format('YYYY-MM-DD')
          saveCarEdit(Object.assign(values, this.uploadIds), this.$i18n.locale).then(res => {
            if (res.status === -11) {
              this.$message.error(`${res.message}`)
              return
            }
            this.visible = false
            this.confirmLoading = false
            this.$emit('ok', values)
          })
        } else {
          this.confirmLoading = false
        }
      })
    },
    frontImgFn(info) {
      this.handleChange(info, 'front_img_id', 'frontImg')
    },
    sideImgFn(info) {
      this.handleChange(info, 'side_img_id', 'sideImg')
    },
    interiorImgFn(info) {
      this.handleChange(info, 'interior_img_id', 'interiorImg')
    },
    insuranceImgFn(info) {
      this.handleChange(info, 'insurance_img_id', 'insuranceImg')
    },
    handleChange(info, imgId, imgSrc) {
      if (info.file.status === 'uploading') {
        this.upload[imgSrc + 'Loading'] = true
        return
      }
      if (info.file.status === 'done') {
        getBase64(info.file.originFileObj, imageUrl => {
          this.upload[imgSrc] = imageUrl
          this.uploadIds[imgId] = info.file.response.data.id
          this.upload[imgSrc + 'Loading'] = false
        })
      }
    },
    beforeUpload(file) {
      const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png'
      if (!isJpgOrPng) {
        this.$message.error('You can only upload JPG file!')
      }
      const isLt2M = file.size / 1024 / 1024 < 1
      if (!isLt2M) {
        this.$message.error('Image must smaller than 1MB!')
      }
      return isJpgOrPng && isLt2M
    },
    handleCancel() {
      this.visible = false
    }
  }
}
</script>
