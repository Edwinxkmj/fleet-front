// eslint-disable-next-line
import { UserLayout, RouteView, BasicLayout, BlankLayout, PageView } from '@/layouts'
// import { bxAnaalyse } from '@/core/icons'

export const asyncRouterMap = [

  {
    path: '/',
    name: 'index',
    component: BasicLayout,
    meta: { title: 'home' },
    redirect: '/bookings/bookingslist',
    children: [
      // dashboard
      {
        path: '/bookings',
        name: 'bookings',
        redirect: '/bookings/list',
        component: PageView,
        meta: { title: 'orderManage', keepAlive: true, icon: 'book', permission: ['bookings'] },
        children: [
          {
            path: '/bookings/bookingslist',
            name: 'bookingslist',
            component: resolve => require(['@/views/bookings/BookingList'], resolve),
            meta: { title: 'orderList', keepAlive: false, permission: ['bookings'] }
          },
          {
            path: '/bookings/bookingppending',
            name: 'bookingpPending',
            component: resolve => require(['@/views/bookings/BookingPending'], resolve),
            meta: { title: 'bookingsPending', keepAlive: false, permission: ['bookingpPending'] }
          }
        ]
      },

      // driver
      {
        path: '/driver',
        name: 'driver',
        redirect: '/driver/driverlist',
        component: PageView,
        meta: { title: 'driverManage', icon: 'user', permission: ['driver'] },
        children: [
          {
            path: '/driver/driverlist',
            name: 'driverlist',
            component: resolve => require(['@/views/driver/DriverList'], resolve),
            meta: { title: 'driverList', keepAlive: false, permission: ['driver'] }
          }
        ]
      },

      // Vehicle
      {
        path: '/vehicle',
        redirect: '/vehicle/vehiclelist',
        component: PageView,
        meta: { title: 'vehicleManagement', icon: 'car', permission: ['vehicle'] },
        children: [
          {
            path: '/vehicle/vehiclelist',
            name: 'vehiclelist',
            component: resolve => require(['@/views/vehicle/VehicleList'], resolve),
            meta: { title: 'vehicleList', keepAlive: false, permission: ['vehicle'] }
          }
        ]
      },

      // Finance
      {
        path: '/finance',
        redirect: '/finance/billList',
        component: PageView,
        meta: { title: 'finance', icon: 'account-book', permission: ['finance'] },
        children: [
          {
            path: '/finance/billList',
            name: 'billList',
            component: resolve => require(['@/views/finance/BillList'], resolve),
            meta: { title: 'billList', keepAlive: false, permission: ['finance'] }
          },
          {
            path: '/finance/settlementList',
            name: 'settlementList',
            component: resolve => require(['@/views/finance/SettlementList'], resolve),
            meta: { title: 'settlementList', keepAlive: false, permission: ['finance'] }
          }
        ]
      }
    ]
  },
  {
    path: '*', redirect: '/404', hidden: true
  }
]

/**
 * 基础路由
 * @type { *[] }
 */
export const constantRouterMap = [
  {
    path: '/user',
    component: UserLayout,
    redirect: '/user/login',
    hidden: true,
    children: [
      {
        path: 'login',
        name: 'login',
        component: resolve => require(['@/views/user/Login'], resolve)
      },
      {
        path: 'register',
        name: 'register',
        component: resolve => require(['@/views/user/Register'], resolve)
      },
      {
        path: 'register-result',
        name: 'registerResult',
        component: resolve => require(['@/views/user/RegisterResult'], resolve)
      },
      {
        path: 'recover',
        name: 'recover',
        component: undefined
      }
    ]
  },

  {
    path: '/test',
    component: BlankLayout,
    redirect: '/test/home',
    children: [
      {
        path: 'home',
        name: 'TestHome',
        component: resolve => require(['@/views/Home'], resolve)
      }
    ]
  },

  {
    path: '/404',
    component: resolve => require(['@/views/exception/404'], resolve)
  },

  {
    path: '/finance/settlementDts',
    name: 'settlementDts',
    component: BasicLayout,
    meta: { title: 'home' },
    redirect: '/finance/settlementDts',
    children: [
      // Finance
      {
        path: '/settlementDts',
        redirect: '/finance/settlementDts',
        component: PageView,
        meta: { title: 'finance', icon: 'account-book', permission: ['finance'] },
        children: [
          {
            path: '/finance/settlementDts',
            name: 'settlementDts',
            component: resolve => require(['@/views/finance/SettlementDts'], resolve),
            meta: { title: 'settlementDts', keepAlive: false, permission: ['finance'] }
          }
        ]
      }
    ]
  }

]
