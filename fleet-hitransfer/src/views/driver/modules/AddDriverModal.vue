<template>
  <a-modal
    :title="$t('driver.addDriver')"
    :width="640"
    :visible="visible"
    :confirmLoading="confirmLoading"
    @ok="handleSubmit"
    @cancel="handleCancel"
  >
    <a-spin :spinning="confirmLoading">
      <a-form :form="form">
        <a-form-item :label="$t('driver.realName')" :labelCol="labelCol" :wrapperCol="wrapperCol">
          <a-input v-decorator="['real_name', {rules: [{required: true}]}]" />
        </a-form-item>

        <a-form-item
          :label="$t('driver.englishName')"
          :labelCol="labelCol"
          :wrapperCol="wrapperCol"
        >
          <a-input v-decorator="['english_name', {rules: [{required: true}]}]" />
        </a-form-item>

        <a-form-item :label="$t('driver.country')" :labelCol="labelCol" :wrapperCol="wrapperCol">
          <a-select
            v-model="countryId"
            :filterOption="filterOption"
            showSearch
            @change="handleChange"
          >
            <a-select-option v-for="item in country" :key="item.id" :value="item.id">{{item.name}}</a-select-option>
          </a-select>
        </a-form-item>

        <a-form-item :label="$t('driver.city')" :labelCol="labelCol" :wrapperCol="wrapperCol">
          <a-select
            :filterOption="filterOption"
            showSearch
            v-decorator="[
            'city_id',
          { rules: [{ required: true }] },
        ]"
          >
            <a-select-option v-for="item in city" :key="item.id" :value="item.id">{{item.name}}</a-select-option>
          </a-select>
        </a-form-item>

        <a-form-item :label="$t('driver.phoneNum')" :labelCol="labelCol" :wrapperCol="wrapperCol">
          <a-input-group :compact="true">
            <a-select
              v-model="areaCode"
              showSearch
              :filterOption="filterOption"
              style="width: 120px;"
            >
              <a-select-option
                v-for="(item,ids) in areaCodeList"
                :key="ids"
                :value="item.value +'_'+ids"
              >{{ item.value + item.name}}</a-select-option>
            </a-select>
            <a-input
              :style="{width: 'calc(100% - 120px)'}"
              v-decorator="['mobile', {rules: [{required: true, message: ''}]}]"
            />
          </a-input-group>
        </a-form-item>

        <a-form-item :label="$t('password')" :labelCol="labelCol" :wrapperCol="wrapperCol">
          <a-input v-decorator="['password', {rules: [{required: true}]}]" />
        </a-form-item>

        <a-form-item :label="$t('driver.wechat')" :labelCol="labelCol" :wrapperCol="wrapperCol">
          <a-input v-decorator="['wechat']" />
        </a-form-item>

        <a-form-item :label="$t('driver.whatsapp')" :labelCol="labelCol" :wrapperCol="wrapperCol">
          <a-input v-decorator="['whatsapp']" />
        </a-form-item>

        <a-form-item :label="$t('driver.model')" :labelCol="labelCol" :wrapperCol="wrapperCol">
          <a-select v-model="carId" :filterOption="filterOption" showSearch>
            <a-select-option v-for="item in cars" :key="item.id" :value="item.id">{{item.car_model + ` (${item.car_brand})`}}</a-select-option>
          </a-select>
        </a-form-item>

        <a-form-item
          :label="$t('driver.enableService')"
          :labelCol="labelCol"
          :wrapperCol="wrapperCol"
        >
          <a-switch v-model="is_server" />
        </a-form-item>
      </a-form>
    </a-spin>
  </a-modal>
</template>

<script>
import Vue from 'vue'
import { ACCOUNT_ID } from '@/store/mutation-types'
import { saveDriver, getCityList, getCountryList, getAreaCode, getCar } from '@/api/driver'
export default {
  data() {
    return {
      labelCol: {
        xs: { span: 24 },
        sm: { span: 7 }
      },
      wrapperCol: {
        xs: { span: 24 },
        sm: { span: 13 }
      },
      areaCode: '+86',
      areaCodeList: [],
      cityId: '',
      city: [],
      country: [],
      countryId: '',
      cars: [],
      carId: '',
      is_server: 'checked',
      visible: false,
      confirmLoading: false,

      form: this.$form.createForm(this)
    }
  },
  created() {
    this.getCountry()
    this.getAreaCodeData()
  },
  methods: {
    add() {
      this.visible = true
      getCar({ account_id: Vue.ls.get(ACCOUNT_ID) }, this.$i18n.locale).then(res => {
        this.cars = res.data
      })
    },
    handleChange(value) {
      this.getCity(value)
    },
    getCountry() {
      getCountryList(this.$i18n.locale).then(res => {
        this.country = res.data
        if (res.data.length > 0) {
          this.countryId = res.data[0].id
          this.getCity(res.data[0].id)
        }
        this.city = []
      })
    },
    getCity(id) {
      getCityList({ country_id: id }, this.$i18n.locale).then(res => {
        this.city = res.data
        if (res.data.length > 0) {
          this.cityId = res.data[0].id
        }
      })
    },
    getAreaCodeData() {
      getAreaCode(this.$i18n.locale).then(res => {
        this.areaCodeList = res.data
      })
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
          values.city_id = this.cityId
          const arr = this.areaCode.split('_')
          values.area_code = arr[0]
          values.is_server = this.is_server ? 1 : 0
          values.car_id = this.carId
          saveDriver(values, this.$i18n.locale).then(res => {
            this.visible = false
            this.confirmLoading = false
            this.$emit('ok', values)
          })
        } else {
          this.confirmLoading = false
        }
      })
    },
    handleCancel() {
      this.visible = false
    }
  }
}
</script>
