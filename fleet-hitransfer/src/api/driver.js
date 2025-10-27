import { axios } from '@/utils/request'

const api = {
  driver: '/driver/lists',
  add: '/driver/add',
  city: '/tools/country-city',
  country: '/tools/all-country',
  areaCode: '/tools/area-code',
  carList: '/tools/driver-car',
  driverDts: '/driver/detail'
}

export default api

export function getDriverList(parameter, lang) {
  const lang2 = lang === 'en-us' ? 'en' : 'zh'
  return axios({
    url: lang2 + api.driver,
    method: 'get',
    params: parameter
  })
}

export function saveDriver(parameter, lang) {
  const lang2 = lang === 'en-us' ? 'en' : 'zh'
  return axios({
    url: lang2 + api.add,
    method: 'post',
    params: parameter
  })
}

export function getDriverDts(parameter, lang) {
  const lang2 = lang === 'en-us' ? 'en' : 'zh'
  return axios({
    url: lang2 + api.driverDts,
    method: 'get',
    params: parameter
  })
}

export function getCityList(parameter, lang) {
  const lang2 = lang === 'en-us' ? 'en' : 'zh'
  return axios({
    url: lang2 + api.city,
    method: 'get',
    params: parameter
  })
}

export function getCountryList(lang) {
  const lang2 = lang === 'en-us' ? 'en' : 'zh'
  return axios({
    url: lang2 + api.country,
    method: 'get'
  })
}

export function getAreaCode(lang) {
  const lang2 = lang === 'en-us' ? 'en' : 'zh'
  return axios({
    url: lang2 + api.areaCode,
    method: 'get'
  })
}

export function getCar(parameter, lang) {
  const lang2 = lang === 'en-us' ? 'en' : 'zh'
  return axios({
    url: lang2 + api.carList,
    method: 'get',
    params: parameter
  })
}
