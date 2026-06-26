import {result_handler, url, get_rand} from './shared'

const get_manager = async token =>
  fetch(url(`manager?rand=${get_rand()}`), {
    method: 'get',
    headers: {
      'Cache-Control': 'no-cache',
      'Authorization': token
    }
  }).then(result_handler)

const signup = async data =>
  fetch(url('manager/auth/signup'), {
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  }).then(result_handler)

const email_confirm = async data =>
  fetch(url('manager/auth/email_confirm'), {
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  }).then(result_handler)

const login = async data =>
  fetch(url('manager/auth/signin'), {
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  }).then(result_handler)

const company = async token =>
  fetch(url(`manager/company?rand=${get_rand()}`), {
    method: 'get',
    headers: {
      'Cache-Control': 'no-cache',
      'Authorization': token
    }
  }).then(result_handler)

const company_update = async (data, token) =>
  fetch(url('manager/company'), {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token
    },
    body: JSON.stringify(data)
  }).then(result_handler)

const by_search = search => search ? 'q=' + search + '&' : ''
const get_employees = async (search, token) =>
  fetch(url(`manager/employee_profiles?${by_search(search)}rand=${get_rand()}`), {
    method: 'get',
    headers: {
      'Cache-Control': 'no-cache',
      'Authorization': token
    }
  }).then(result_handler)

const create_employee = async (data, token) => 
  fetch(url('manager/employee_profiles'), {
    method: 'post',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token
    },
    body: JSON.stringify(data)
  }).then(result_handler)

const remove_employee = async (id, token) =>
  fetch(url(`manager/employee_profiles/${id}`), {
    method: 'delete',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token
    }
  })

const get_managers = async token =>
  fetch(url(`manager/manager_contacts?q=7900&rand=${get_rand()}`), {
    method: 'get',
    headers: {
      'Cache-Control': 'no-cache',
      'Authorization': token
    }
  }).then(result_handler)

const create_manager = async (data, token) => 
  fetch(url('manager/manager_contacts'), {
    method: 'post',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token
    },
    body: JSON.stringify(data)
  }).then(result_handler)

const remove_manager = async (id, token) =>
  fetch(url(`manager/manager_contacts/${id}`), {
    method: 'delete',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token
    }
  })

const reset_password = async data =>
  fetch(url('manager/auth/reset_password'), {
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  }).then(result_handler)

const define_password = async data =>
  fetch(url('manager/auth/define_password'), {
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  }).then(result_handler)

const send_email_confirm = async data =>
  fetch(url('manager/auth/send_email_confirm'), {
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  }).then(result_handler)

const get_balance_params = data => 
  `?daten=${data.daten}&datep=${data.datep}`
const balance = async (data, token) =>
  fetch(url(`manager/stats/balance${get_balance_params(data)}&rand=${get_rand()}`), {
    method: 'get',
    headers: {
      'Authorization': token
    }
  }).then(result_handler)

const get_query = q => q ? `&q=${q}` : ''
const get_transaction_params = data => 
  `?daten=${data.daten}&datep=${data.datep}${get_query(data.q)}&page=${data.page}`
const transactions = async (data, token) =>
  fetch(url(`manager/stats/transactions${get_transaction_params(data)}&rand=${get_rand()}`), {
    method: 'get',
    headers: {
      'Authorization': token
    }
  }).then(result_handler)

const get_download_params = data => 
  `?daten=${data.daten}&datep=${data.datep}`
const transactions_download = async (data, token) =>
  fetch(url(`manager/stats/download${get_download_params(data)}&rand=${get_rand()}`), {
    method: 'get',
    headers: {
      'Authorization': token
    }
  })

export const manager = {
  manager: get_manager,
  signup,
  email_confirm,
  login,
  company,
  company_update,
  get_employees,
  create_employee,
  remove_employee,
  reset_password,
  define_password,
  send_email_confirm,
  balance,
  transactions,
  transactions_download,
  get_managers,
  create_manager,
  remove_manager
}
