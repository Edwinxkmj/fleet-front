<template>
  <a-card :bordered="false">
    <div class="table-page-search-wrapper">
      <a-form layout="inline"></a-form>
    </div>

    <s-table
      ref="settlementDtsTable"
      size="default"
      rowKey="settlementDtsKey"
      :columns="columns"
      :data="loadData"
      showPagination="auto"
      :scroll="{x: 1100}"
      bordered
    >
      <span
        slot="in_cycle"
        slot-scope="text"
      >{{ text === 0 ? $t('financem.inCycle') : $t('financem.outCycle')}}</span>

      <span slot="action" slot-scope="text, record">
        <template>
          <a @click="handleDts(record)">{{ $t('financem.ViewBillList') }}</a>
        </template>
      </span>
    </s-table>
    <bill-list-modal ref="billModal" />
  </a-card>
</template>

<script>
import { STable } from '@/components'
import { getBillOrder } from '@/api/finance'
import BillListModal from './modules/BillListModules'

export default {
  name: 'BillTable',
  components: {
    STable,
    BillListModal
  },
  data() {
    return {
      mdl: {},
      // 高级搜索 展开/关闭
      advanced: false,
      // 查询参数
      queryParam: {},
      status: ['', this.$t('driver.pending'), this.$t('driver.passed'), this.$t('driver.failure')],
      // 表头
      columns: [
        {
          title: this.$t('financem.OrderNo'),
          dataIndex: 'out_trade_no'
        },
        {
          title: this.$t('financem.IsInCycle'),
          dataIndex: 'in_cycle',
          scopedSlots: { customRender: 'in_cycle' }
        },
        {
          title: this.$t('financem.UseTime'),
          dataIndex: 'use_time'
        },
        {
          title: this.$t('financem.CarType'),
          dataIndex: 'car'
        },
        {
          title: this.$t('financem.Currency'),
          dataIndex: 'currency'
        },
        {
          title: this.$t('financem.PurchaseAmount'),
          dataIndex: 'grap_price'
        },
        {
          title: this.$t('financem.ComplaintAmount'),
          dataIndex: 'compensate_price'
        },
        {
          title: this.$t('financem.SettlementAmount'),
          dataIndex: 'settle_price'
        },
        {
          title: this.$t('book.operating'),
          dataIndex: 'action',
          width: '150px',
          scopedSlots: { customRender: 'action' }
        }
      ],
      // 加载数据方法 必须为 Promise 对象
      loadData: parameter => {
        return getBillOrder(Object.assign({ id: this.$route.query.id }), this.$i18n.locale).then(res => {
          return res.data
        })
      },
      selectedRowKeys: [],
      selectedRows: []
    }
  },
  methods: {
    handleDts(record) {
      record.id = this.$route.query.id
      this.$refs.billModal.view(record)
    }
  }
}
</script>
