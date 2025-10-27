<template>
  <a-modal
    :title="$t('book.disptchDriver')"
    :width="720"
    :visible="visible"
    :confirmLoading="confirmLoading"
    @ok="handleSubmit"
    @cancel="handleCancel"
  >
    <a-spin :spinning="driverLoading">
      <a-form :form="form">
        <p>
          <b>{{ $t('book.driverSelection') }}：</b>
        </p>
        <table class="ant-table-fixed dispatch-table">
          <thead class="ant-table-thead">
            <tr>
              <th></th>
              <th>{{ $t('driver.realName') }}</th>
              <th>{{ $t('driver.englishName') }}</th>
              <th>{{ $t('driver.city') }}</th>
              <th>{{ $t('driver.phoneNum') }}</th>
              <th>{{ $t('driver.wechat') }}</th>
              <th>{{ $t('driver.whatsapp') }}</th>
            </tr>
          </thead>
          <tbody class="ant-table-tbody">
            <tr v-for="(item,ids) in driverData" :key="ids" :value="item.id">
              <td>
                <a-radio-group v-model="form.driver_id">
                  <a-radio :value="item.id"></a-radio>
                </a-radio-group>
              </td>
              <td>{{ item.real_name }}</td>
              <td>{{ item.english_name }}</td>
              <td>{{ item.city_name }}</td>
              <td>{{ item.area_code + item.mobile }}</td>
              <td>{{ item.wechat }}</td>
              <td>{{ item.whatsapp }}</td>
            </tr>
          </tbody>
        </table>

        <p style="margin-top: 20px">
          <b>{{ $t('book.vehicleSelection') }}：</b>
        </p>
        <table class="ant-table-fixed dispatch-table">
          <thead class="ant-table-thead">
            <tr>
              <th></th>
              <th>{{ $t('car.accountName') }}</th>
              <th>{{ $t('driver.brand') }}</th>
              <th>{{ $t('driver.model') }}</th>
              <th>{{ $t('car.type') }}</th>
            </tr>
          </thead>
          <tbody class="ant-table-tbody">
            <tr v-for="(item,ids) in carData" :key="ids" :value="item.id">
              <td>
                <a-radio-group v-model="form.car_id">
                  <a-radio :value="item.id"></a-radio>
                </a-radio-group>
              </td>
              <td>{{ item.account_name }}</td>
              <td>{{ item.car_brand }}</td>
              <td>{{ item.car_model }}</td>
              <td>{{ item.type }}</td>
            </tr>
          </tbody>
        </table>
      </a-form>
    </a-spin>
  </a-modal>
</template>

<script>
import { getDirverList, getCarList, saveDispatch } from '@/api/bookings'
export default {
  data() {
    return {
      visible: false,
      driverData: [],
      carData: [],
      labelCol: {
        xs: { span: 24 },
        sm: { span: 3 }
      },
      wrapperCol: {
        xs: { span: 24 },
        sm: { span: 19 }
      },
      confirmLoading: false,
      driverLoading: true,
      // 加载数据方法 必须为 Promise 对象
      form: {
        car_id: '',
        driver_id: '',
        id: ''
      }
    }
  },
  methods: {
    add(record) {
      this.visible = true
      this.form.id = record.id

      getDirverList(this.$i18n.locale).then(res => {
        this.driverData = res.data.list
        this.driverLoading = false
      })

      getCarList(this.$i18n.locale).then(res => {
        this.carData = res.data.list
        this.driverLoading = false
      })
    },
    handleSubmit() {
      this.confirmLoading = true
      saveDispatch(this.form, this.$i18n.locale).then(res => {
        this.confirmLoading = false
        if (res.status === 200) {
          this.visible = false
          this.$emit('ok')
        } else {
          this.$notification['error']({
            message: this.$t('error'),
            description: res.message,
            duration: 4
          })
        }
      })
    },
    handleCancel() {
      this.visible = false
    }
  }
}
</script>

<style scoped>
.dispatch-table {
  width: 100%;
}
</style>
