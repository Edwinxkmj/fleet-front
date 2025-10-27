<template>
  <a-modal
    :title="$t('financem.OrderDetail')"
    :width="800"
    :visible="visible"
    :confirmLoading="confirmLoading"
    @cancel="handleCancel"
  >
    <a-spin :spinning="confirmLoading">
      <a-form class="bill-form">
        <table class="ant-table-fixed dispatch-table">
          <thead class="ant-table-thead">
            <tr>
              <th>{{ $t('financem.SettlementNo') }}</th>
              <th>{{ $t('financem.OrderNo') }}</th>
              <th>{{ $t('financem.TransationType') }}</th>
              <th>{{ $t('financem.Amount') }}</th>
              <th>{{ $t('financem.IsPay') }}</th>
              <th>{{ $t('financem.BankReceiptNo') }}</th>
              <th>{{ $t('remark') }}</th>
            </tr>
          </thead>
          <tbody class="ant-table-tbody">
            <tr v-for="(item,ids) in billList" :key="ids" :value="item.id">
              <td style="width: 200px">{{ item.serial_no }}</td>
              <td>{{ item.out_trade_no }}</td>
              <td>{{ item.title }}</td>
              <td>{{ item.money }}</td>
              <td>{{ item.is_pay === 1 ? $t('financem.Paid') : $t('financem.Unpaid') }}</td>
              <td>{{ item.bank_receipt_no }}</td>
              <td>{{ item.reason }}</td>
            </tr>
          </tbody>
        </table>
      </a-form>
    </a-spin>
  </a-modal>
</template>

<script>
import { getBilloOderFlow } from '@/api/finance'
export default {
  data() {
    return {
      visible: false,
      driverData: [],
      billList: [],
      labelCol: {
        xs: { span: 24 },
        sm: { span: 3 }
      },
      wrapperCol: {
        xs: { span: 24 },
        sm: { span: 19 }
      },
      confirmLoading: true
    }
  },
  methods: {
    view(record) {
      this.visible = true
      const param = { id: record.id, out_trade_no: record.out_trade_no }
      getBilloOderFlow(param, this.$i18n.locale).then(res => {
        this.billList = res.data.list
        this.confirmLoading = false
        console.log(res)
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

.bill-form {
  overflow: auto
}

.bill-form th {
  min-width: 120px;
}
</style>
