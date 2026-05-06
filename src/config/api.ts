export const BASE_URL = '/api'

export const API = {
  SPEC: {
    LIST: `${BASE_URL}/spec/list`,
    ADD: `${BASE_URL}/spec/add`,
    DELETE: `${BASE_URL}/spec/delete`
  },
  CUSTOMER: {
    LIST: `${BASE_URL}/customer/list`,
    ADD: `${BASE_URL}/customer/add`,
    DELETE: `${BASE_URL}/customer/delete`
  },
  INVENTORY: {
    LIST: `${BASE_URL}/inventory/list`,
    ADD: `${BASE_URL}/inventory/add`,
    UPDATE: `${BASE_URL}/inventory/update`,
    DELETE: `${BASE_URL}/inventory/delete`
  },
  TRADE: {
    LIST: `${BASE_URL}/trade/list`,
    ADD: `${BASE_URL}/trade/add`,
    UPDATE: `${BASE_URL}/trade/update`,
    DELETE: `${BASE_URL}/trade/delete`
  }
}
