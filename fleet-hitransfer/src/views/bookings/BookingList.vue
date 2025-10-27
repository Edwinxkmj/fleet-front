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
          <template v-if="advanced">
            <a-col :md="8" :sm="24">
              <a-form-item :label="$t('book.useTime')">
                <a-date-picker
                  v-model="queryParam.date"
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
              <a-button
                style="margin-left: 8px"
                type="primary"
                @click="exportBtn()"
              >{{ $t('export') }}</a-button>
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
      ref="table"
      size="default"
      rowKey="bookingKey"
      :columns="columns"
      :data="loadData"
      :onChange="changeBooking"
      showPagination="auto"
      :scroll="{x: 1500}"
      bordered
    >
      <a slot="out_trade_no" @click="handleEdit(record)" slot-scope="text, record">{{ text }}</a>
      <span slot="action" slot-scope="text, record">
        <template>
          <a @click="handleEdit(record)">{{ $t('details') }}</a>
          <a-divider type="vertical" />
          <a @click="handleDis(record)">{{ $t('book.disptch') }}</a>
        </template>
      </span>
    </s-table>
    <booking-dts-modal ref="modal" @ok="handleOk" />
    <dispatch-modal ref="dispatch" @ok="handleOk"></dispatch-modal>
  </a-card>
</template>

<script>
import moment from 'moment'
import { STable, Ellipsis } from '@/components'
import BookingDtsModal from './modules/BookingDetails'
import DispatchModal from './modules/DispatchDriver'
import { getBookingsList } from '@/api/bookings'
import { baseURL } from '@/utils/request'

export default {
  name: 'BookingTable',
  components: {
    STable,
    Ellipsis,
    BookingDtsModal,
    DispatchModal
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
          dataIndex: 'out_trade_no',
          scopedSlots: { customRender: 'out_trade_no' }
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
          width: '160px',
          scopedSlots: { customRender: 'action' }
        }
      ],
      // 加载数据方法 必须为 Promise 对象
      loadData: parameter => {
        if (this.queryParam.date) {
          this.queryParam.date = moment(this.queryParam.date).format('YYYY-MM-DD')
        }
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
          console.log(res.data.list)
          res.data.list.map((item, index) => {
            if (item.children) {
              item.child = item.children
              delete item.children
            }
          })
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
  created() {
    // getRoleList({ t: new Date() })
  },
  methods: {
    exportBtn() {
      const lang = this.$i18n.locale === 'en-us' ? 'en' : 'zh'
      location.href = baseURL + lang + '/orders/down-lode'
    },
    changeBooking(pagination, filters, sorter) {
      console.log(sorter)
    },
    handleEdit(record) {
      this.$refs.modal.edit(record)
    },
    handleDis(record) {
      this.$refs.dispatch.add(record)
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

<style scoped>
.ant-table-row-expand-icon {
  display: none !important;
}
</style>
