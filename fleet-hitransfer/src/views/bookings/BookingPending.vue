<template>
  <a-card :bordered="false">
    <div class="table-page-search-wrapper">
      <a-form layout="inline">
        <a-row :gutter="48">
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('book.driverOrderNo')">
              <a-input v-model="queryParam.out_trade_no" placeholder />
            </a-form-item>
          </a-col>
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('book.status')">
              <a-select v-model="queryParam.status" :placeholder="$t('select')" default-value="0">
                <a-select-option value="0">{{ $t('all') }}</a-select-option>
                <a-select-option value="1">{{ $t('book.waitingOrder') }}</a-select-option>
                <a-select-option value="2">{{ $t('book.waitingService') }}</a-select-option>
                <a-select-option value="3">{{ $t('book.processing') }}</a-select-option>
                <a-select-option value="4">{{ $t('book.uncleared') }}</a-select-option>
                <a-select-option value="5">{{ $t('book.cleared') }}</a-select-option>
                <a-select-option value="6">{{ $t('book.canceled') }}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :md="!advanced && 8 || 24" :sm="24">
            <span
              class="table-page-search-submitButtons"
              :style="advanced && { float: 'right', overflow: 'hidden' } || {} "
            >
              <a-button type="primary" @click="$refs.table.refresh(true)">{{ $t('search') }}</a-button>
              <a-button style="margin-left: 8px" @click="() => queryParam = {}">{{ $t('reset') }}</a-button>
            </span>
          </a-col>
        </a-row>
      </a-form>
    </div>

    <s-table
      ref="table"
      size="default"
      rowKey="pendingKey"
      :columns="columns"
      :data="loadData"
      :onChange="changeBooking"
      showPagination="auto"
      :scroll="{x: 1500}"
      bordered
    >
      <span slot="serial" slot-scope="text, record, index">{{ index + 1 }}</span>
      <span slot="status" slot-scope="text">
        <a-badge :status="text | statusTypeFilter" :text="text | statusFilter" />
      </span>
      <span slot="description" slot-scope="text">
        <ellipsis :length="4" tooltip>{{ text }}</ellipsis>
      </span>

      <span slot="action" slot-scope="text, record">
        <template>
          <a @click="handleEdit(record)">{{ $t('details') }}</a>
          <!-- <a-divider type="vertical" /> -->
          <!-- <a @click="handleSub(record)">订阅报警</a> -->
        </template>
      </span>
    </s-table>
    <booking-dts-modal ref="modal" @ok="handleOk" />
  </a-card>
</template>

<script>
import { STable, Ellipsis } from '@/components'
import BookingDtsModal from './modules/BookingDetails'
// import StepByStepModal from './modules/StepByStepModal'
// import CreateForm from './modules/CreateForm'
import { getBookingsList } from '@/api/bookings'

export default {
  name: 'BookingTable',
  components: {
    STable,
    Ellipsis,
    BookingDtsModal
  },
  data() {
    return {
      mdl: {},
      // 高级搜索 展开/关闭
      advanced: false,
      // 查询参数
      queryParam: {},
      // 表头
      columns: [
        {
          title: this.$t('book.driverOrderNo'),
          dataIndex: 'out_trade_no'
        },
        {
          title: this.$t('book.driver'),
          dataIndex: 'driver'
        },
        {
          title: this.$t('book.type'),
          dataIndex: 'type'
        },
        {
          title: this.$t('book.status'),
          dataIndex: 'status_text'
        },
        {
          title: this.$t('book.city'),
          dataIndex: 'city'
        },
        {
          title: this.$t('book.model'),
          dataIndex: 'car'
        },
        {
          title: this.$t('book.useTime'),
          dataIndex: 'use_time',
          sorter: true
        },
        {
          title: this.$t('book.price'),
          dataIndex: 'price',
          sorter: true
        },
        {
          title: this.$t('book.bookingRemarks'),
          dataIndex: 'remark'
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
        this.queryParam.date = this.getTomorrowDay()
        if (parameter.sortField) {
          if (parameter.sortField === 'use_time') {
            parameter.sort_time = parameter.sortOrder.substr(0, parameter.sortOrder.length - 3)
          } else if (parameter.sortField === 'price') {
            parameter.sort_price = parameter.sortOrder.substr(0, parameter.sortOrder.length - 3)
          }
          delete parameter.sortField
          delete parameter.sortOrder
        }
        return getBookingsList(Object.assign(parameter, this.queryParam), this.$i18n.locale).then(res => {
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
          selectedRowKeys: this.selectedRowKeys,
          onChange: this.onSelectChange
        }
      },
      optionAlertShow: false
    }
  },
  filters: {},
  created() {},
  methods: {
    getTomorrowDay() {
      var day = new Date()
      day.setTime(day.getTime() + 24 * 60 * 60 * 1000)
      return day.getFullYear() + '-' + (day.getMonth() + 1) + '-' + day.getDate()
    },
    handleEdit(record) {
      this.$refs.modal.edit(record)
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
    onSelectChange(selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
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
