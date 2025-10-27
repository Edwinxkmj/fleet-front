import { axios } from '@/utils/request'

const api = {
  carlist: '/driver/car-lists',
  add: '/driver/car-add',
  car: '/driver/car-add',
  carDts: '/driver/car-detail',
  careEit: '/driver/car-edit',
  carEditPost: '/driver/car-edit'
}

export default api

export function getCarList(parameter, lang) {
  const lang2 = lang === 'en-us' ? 'en' : 'zh'
  return axios({
    url: lang2 + api.carlist,
    method: 'get',
    params: parameter
  })
}

export function saveCar(parameter, lang) {
  const lang2 = lang === 'en-us' ? 'en' : 'zh'
  return axios({
    url: lang2 + api.add,
    method: 'post',
    params: parameter
  })
}

export function getCar(lang) {
  const lang2 = lang === 'en-us' ? 'en' : 'zh'
  return axios({
    url: lang2 + api.car,
    method: 'get'
  })
}

export function getVehicleDts(parameter, lang) {
  const lang2 = lang === 'en-us' ? 'en' : 'zh'
  return axios({
    url: lang2 + api.carDts,
    method: 'get',
    params: parameter
  })
}

export function getCarEdit(parameter, lang) {
  const lang2 = lang === 'en-us' ? 'en' : 'zh'
  return axios({
    url: lang2 + api.careEit,
    method: 'get',
    params: parameter
  })
}

export function saveCarEdit(parameter, lang) {
  const lang2 = lang === 'en-us' ? 'en' : 'zh'
  return axios({
    url: lang2 + api.carEditPost,
    method: 'post',
    params: parameter
  })
}
