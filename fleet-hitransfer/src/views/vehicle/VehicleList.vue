<template>
  <a-card :bordered="false">
    <div class="table-page-search-wrapper">
      <a-form layout="inline">
        <a-row :gutter="48">
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('car.type')">
              <a-select v-model="queryParam.type" :placeholder="$t('select')" default-value="0">
                <a-select-option value="0">{{ $t('all') }}</a-select-option>
                <a-select-option value="1">{{ $t('car.economic')}}</a-select-option>
                <a-select-option value="2">{{ $t('car.luxury') }}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('book.status')">
              <a-select v-model="queryParam.status" :placeholder="$t('select')" default-value="0">
                <a-select-option value="0">{{ $t('all') }}</a-select-option>
                <a-select-option value="1">{{ status[1] }}</a-select-option>
                <a-select-option value="2">{{ status[2] }}</a-select-option>
                <a-select-option value="3">{{ status[3] }}</a-select-option>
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

    <div class="table-operator">
      <a-button type="primary" icon="plus" @click="$refs.createModal.add()">{{$t('add')}}</a-button>
    </div>

    <s-table
      ref="table"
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
      <span slot="description" slot-scope="text">
        <ellipsis :length="4" tooltip>{{ text }}</ellipsis>
      </span>

      <span slot="action" slot-scope="text, record">
        <template>
          <a @click="handleDts(record)">{{ $t('details') }}</a>
          <a-divider type="vertical" />
          <a @click="handleEdit(record)">{{ $t('edit') }}</a>
          <!-- <a-divider type="vertical" /> -->
          <!-- <a @click="handleSub(record)">订阅报警</a> -->
        </template>
      </span>
    </s-table>
    <create-form ref="createModal" @ok="handleOk" />
    <vehicle-dts-modal ref="modal"/>
    <edit-vehicle-modal ref="editModal" @ok="handleOk"/>
  </a-card>
</template>

<script>
import { STable, Ellipsis } from '@/components'
import VehicleDtsModal from './modules/VehicleDtsModal'
import EditVehicleModal from './modules/EditVehicleModal'
import CreateForm from './modules/AddVehicleModal'
import { getCarList } from '@/api/vehicle'

export default {
  name: 'VehicleTable',
  components: {
    STable,
    Ellipsis,
    VehicleDtsModal,
    CreateForm,
    EditVehicleModal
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
          title: this.$t('car.accountName'),
          dataIndex: 'account_name'
        },
        {
          title: this.$t('driver.brand'),
          dataIndex: 'car_brand'
        },
        {
          title: this.$t('driver.model'),
          dataIndex: 'car_model'
        },
        {
          title: this.$t('car.manufactureTime'),
          dataIndex: 'manufacture_date'
        },
        {
          title: this.$t('car.seat'),
          dataIndex: 'seats'
        },
        {
          title: this.$t('car.type'),
          dataIndex: 'type'
        },
        {
          title: this.$t('driver.status'),
          dataIndex: 'status'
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
        return getCarList(Object.assign(parameter, this.queryParam), this.$i18n.locale).then(res => {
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
