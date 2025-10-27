import { axios } from '@/utils/request'

const api = {
  financelists: '/finance/finance-lists',
  billlists: '/finance/bill-lists',
  billorder: '/finance/bill-order',
  billorderflow: '/finance/bill-order-flow'
}

export default api

export function getFinanceList(parameter, lang) {
  const lang2 = lang === 'en-us' ? 'en' : 'zh'
  return axios({
    url: lang2 + api.financelists,
    method: 'get',
    params: parameter
  })
}

export function getBillList(parameter, lang) {
  const lang2 = lang === 'en-us' ? 'en' : 'zh'
  return axios({
    url: lang2 + api.billlists,
    method: 'get',
    params: parameter
  })
}

export function getBillOrder(parameter, lang) {
  const lang2 = lang === 'en-us' ? 'en' : 'zh'
  return axios({
    url: lang2 + api.billorder,
    method: 'get',
    params: parameter
  })
}

export function getBilloOderFlow(parameter, lang) {
  const lang2 = lang === 'en-us' ? 'en' : 'zh'
  return axios({
    url: lang2 + api.billorderflow,
    method: 'get',
    params: parameter
  })
}
