import {result_handler, url, get_rand} from './shared'

const signup = async data =>
  fetch(url('employee/auth/signup'), {
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  }).then(result_handler)

const phone_confirm = async data => 
  fetch(url('employee/auth/phone_confirm'), {
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  }).then(result_handler)

const login = async data =>
  fetch(url('employee/auth/signin'), {
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  }).then(result_handler)

const update = async (data, token) =>
  fetch(url('employee'), {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token
    },
    body: JSON.stringify(data)
  }).then(result_handler)

const upload_avatar = async (data, token) =>
  fetch(url('employee'), {
    method: 'PATCH',
    headers: {
      'Authorization': token
    },
    body: data
  })

const companies = async token =>
  fetch(url(`employee/companies?rand=${get_rand()}`), {
    method: 'get',
    headers: {
      'Cache-Control': 'no-cache',
      'Authorization': token
    }
  }).then(result_handler)

const company_confirm = async (id, token) =>
  fetch(url(`employee/companies/${id}/confirm`), {
    method: 'PATCH',
    headers: {
      'Authorization': token
    }
  }).then(result_handler)

const reset_password = async data =>
  fetch(url('employee/auth/reset_password'), {
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  })

const define_password = async data =>
  fetch(url('employee/auth/reset_password'), {
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  }).then(result_handler)

const get_employee = async token =>
  fetch(url(`employee?rand=${get_rand()}`), {
    method: 'get',
    headers: {
      'Cache-Control': 'no-cache',
      'Authorization': token
    }
  }).then(result_handler)

const send_phone_confirm = async data =>
  fetch(url('employee/auth/send_phone_confirm'), {
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  })

const balance = async token =>
  fetch(url(`employee/stats/balance?rand=${get_rand()}`), {
    method: 'get',
    headers: {
      'Cache-Control': 'no-cache',
      'Authorization': token
    }
  }).then(result_handler)

const transactions = async (page, token) =>
  fetch(url(`employee/stats/transactions?page=${page}&rand=${get_rand()}`), {
    method: 'get',
    headers: {
      'Cache-Control': 'no-cache',
      'Authorization': token
    }
  }).then(result_handler)

const remove = token =>
  fetch(url('employee'), {
    method: 'DELETE',
    headers: {
      'Authorization': token
    }
  })

const company_update = async (data, token) => 
  fetch(url('employee/company'), {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token
    },
    body: JSON.stringify(data)
  }).then(result_handler)

export const employee = {
  signup,
  phone_confirm,
  login,
  update,
  upload_avatar,
  companies,
  company_confirm,
  reset_password,
  define_password,
  employee: get_employee,
  send_phone_confirm,
  balance,
  transactions,
  remove,
  company_update
}
