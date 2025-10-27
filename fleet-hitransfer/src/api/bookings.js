import { axios } from '@/utils/request'

const api = {
  driver: '/orders/lists',
  driverlist: '/driver/lists?page=1&pagesize=1000',
  carlist: '/driver/car-lists?page=1&pagesize=1000&status=2',
  dispatch: '/orders/dispatch'
}

export default api

export function getBookingsList(parameter, lang) {
  const lang2 = lang === 'en-us' ? 'en' : 'zh'
  return axios({
    url: lang2 + api.driver,
    method: 'get',
    params: parameter
  })
}

export function getDirverList(lang) {
  const lang2 = lang === 'en-us' ? 'en' : 'zh'
  return axios({
    url: lang2 + api.driverlist,
    method: 'get'
  })
}

export function getCarList(lang) {
  const lang2 = lang === 'en-us' ? 'en' : 'zh'
  return axios({
    url: lang2 + api.carlist,
    method: 'get'
  })
}

export function saveDispatch(parameter, lang) {
  const lang2 = lang === 'en-us' ? 'en' : 'zh'
  return axios({
    url: lang2 + api.dispatch,
    method: 'post',
    params: parameter
  })
}
