<template>
  <a-card :bordered="false">
    <div class="table-page-search-wrapper">
      <a-form layout="inline">
        <a-row :gutter="48">
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('financem.SettlementNo')">
              <a-input v-model="queryParam.statement_no" placeholder />
            </a-form-item>
          </a-col>
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('book.status')">
              <a-select v-model="queryParam.status" :placeholder="$t('select')" default-value="0">
                <a-select-option value="0">{{ $t('all') }}</a-select-option>
                <a-select-option value="1">{{ $t('driver.pending') }}</a-select-option>
                <a-select-option value="2">{{ $t('driver.passed') }}</a-select-option>
                <a-select-option value="3">{{ $t('driver.failure') }}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <template v-if="advanced">
            <a-col :md="8" :sm="24">
              <a-form-item :label="$t('financem.CycleTime')">
                <a-date-picker
                  v-model="queryParam.bill_date"
                  style="width: 100%"
                  :placeholder="$t('select')"
                />
              </a-form-item>
            </a-col>
          </template>
          <a-col :md="!advanced && 8 || 24" :sm="24">
            <span
              class="table-page-search-submitButtons"
              :style="advanced && { float: 'right', overflow: 'hidden' } || {} "
            >
              <a-button type="primary" @click="$refs.table.refresh(true)">{{ $t('search') }}</a-button>
              <a-button style="margin-left: 8px" @click="() => queryParam = {}">{{ $t('reset') }}</a-button>
              <a @click="toggleAdvanced" style="margin-left: 8px">
                {{ advanced ? $t('close') : $t('more') }}
                <a-icon :type="advanced ? 'up' : 'down'" />
              </a>
            </span>
          </a-col>
        </a-row>
      </a-form>
    </div>

    <s-table
      ref="billTable"
      size="default"
      rowKey="driverKey"
      :columns="columns"
      :data="loadData"
      showPagination="auto"
      :scroll="{x: 1100}"
      bordered
    >
      <span slot="serial" slot-scope="text, record, index">{{ index + 1 }}</span>
      <span slot="status" slot-scope="text">
        <a-badge :status="text | statusTypeFilter" :text="text | statusFilter" />
      </span>
      <span slot="statement_no" slot-scope="text">
        <a @click="goSettlementDts(record)">{{text}}</a>
      </span>

      <!-- <span slot="action" slot-scope="text, record">
        <template>
          <a @click="handleDts(record)">{{ $t('details') }}</a>
          <a-divider type="vertical" />
          <a @click="handleEdit(record)">{{ $t('edit') }}</a>
        </template>
      </span>-->
    </s-table>
  </a-card>
</template>

<script>
import { STable, Ellipsis } from '@/components'
import { getBillList } from '@/api/finance'

export default {
  name: 'BillTable',
  components: {
    STable,
    Ellipsis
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
          title: this.$t('financem.SettlementNo'),
          dataIndex: 'statement_no',
          scopedSlots: { customRender: 'statement_no' }
        },
        {
          title: this.$t('financem.DriverName'),
          dataIndex: 'driver_name'
        },
        {
          title: this.$t('financem.BankAccountName'),
          dataIndex: 'type'
        },
        {
          title: this.$t('financem.CycleBeginTime'),
          dataIndex: 'start_date'
        },
        {
          title: this.$t('financem.CycleEndTime'),
          dataIndex: 'end_date'
        },
        {
          title: this.$t('financem.SettlementStatus'),
          dataIndex: 'is_pay'
        },
        {
          title: this.$t('financem.Currency'),
          dataIndex: 'currency'
        },
        {
          title: this.$t('financem.PurchaseAmount'),
          dataIndex: 'purchase_money'
        },
        {
          title: this.$t('financem.AmountPaid'),
          dataIndex: 'pay_money'
        },
        {
          title: this.$t('financem.UnpaidAmount'),
          dataIndex: 'unpay_money'
        },
        {
          title: this.$t('financem.ComplaintAmount'),
          dataIndex: 'deduction_money'
        },
        {
          title: this.$t('financem.CreateTime'),
          dataIndex: 'create_time'
        }
        // {
        //   title: this.$t('book.operating'),
        //   dataIndex: 'action',
        //   width: '150px',
        //   scopedSlots: { customRender: 'action' }
        // }
      ],
      // 加载数据方法 必须为 Promise 对象
      loadData: parameter => {
        return getBillList(Object.assign(parameter, this.queryParam), this.$i18n.locale).then(res => {
          return res.data
        })
      },
      selectedRowKeys: [],
      selectedRows: [],

      // custom table alert & rowSelection
      options: {
        alert: {
          show: false,
          clear: () => {
            this.selectedRowKeys = []
          }
        },
        rowSelection: {
          selectedRowKeys: this.selectedRowKeys
        }
      },
      optionAlertShow: false
    }
  },
  filters: {},
  created() {
    // getRoleList({ t: new Date() })
  },
  methods: {
    goSettlementDts(record) {
      this.$router.push({ path: '/finance/settlementDts', query: { id: record.id } })
    },
    handleDts(record) {
      this.$refs.modal.edit(record)
    },
    handleEdit(record) {
      this.$refs.editModal.edit(record)
    },
    handleSub(record) {
      if (record.status !== 0) {
        this.$message.info(`${record.no} 订阅成功`)
      } else {
        this.$message.error(`${record.no} 订阅失败，规则已关闭`)
      }
    },
    handleOk() {
      this.$refs.table.refresh()
    },
    toggleAdvanced() {
      this.advanced = !this.advanced
    },
    resetSearchForm() {
      this.queryParam = {}
    }
  }
}
</script>
