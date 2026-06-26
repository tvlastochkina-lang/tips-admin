import {useState, useEffect} from 'react'
import {enqueueSnackbar} from 'notistack'
import {useNavigate} from 'react-router-dom'

import {useTipsContext, useLang} from 'lib'
import {employee as employee_api} from 'api'

export const useRestore = () => {
  const [error, set_error] = useState()
  const [counter, set_counter] = useState(600)
  //const [signup_employee, set_signup_employee] = useState()
  const navigate = useNavigate()

  const {
    employee,
    //set_employee,
    //set_company,
    //set_token
  } = useTipsContext()
  const {phone_error} = useLang(lang => lang.employee.code)

  useEffect(() => {
    if (employee)
      navigate('/employee/main')
  }, [employee])

  useEffect(() => {
    (async () => {
      const employee_string = localStorage.getItem('employee_signup')
      if (!employee_string) {
        navigate('/employee/login')
        return
      }
      const employee_from_signup = JSON.parse(employee_string)
      set_signup_employee(employee_from_signup)
      const send_res = await employee_api.send_phone_confirm({
        employee: {
          phone: employee_from_signup.phone
        }
      })
      if (send_res.error) {
        set_error(phone_error)
        return
      }
      const interval_id = window.setInterval(() => {
        set_counter(counter => {
          if (counter > 0) return counter - 1
          clearInterval(interval_id)
        })
      }, 1000)
    })()
  }, [])

  const confirm_code = async code => {
    const confirm_res = await employee_api.phone_confirm({
      employee: {
        phone: signup_employee.phone,
        code
      }
    })
    if (confirm_res.error?.type === 'USER_NOT_FOUND') {
      set_error(confirm_res.error.message)
      return
    }
    if (confirm_res.error?.type === 'TOKEN_EXPIRED') {
      set_error(confirm_res.error.message)
      return
    }
    if (confirm_res.error?.type === 'code') {
      set_error(confirm_res.error.message)
      return
    }
    if (confirm_res.employee) {
      set_employee(confirm_res.employee)
      set_company(confirm_res.company)
      set_token(confirm_res.employee.jwt)
      localStorage.removeItem('manager_token')
      localStorage.setItem('employee_token', confirm_res.employee.jwt)
    }
  }

  const send_code = async () => {
    const send_res = await employee_api.send_phone_confirm(signup_employee.phone)
    if (send_res.error) {
      set_error(phone_error)
      return
    }
    set_counter(600)
    const interval_id = window.setInterval(() => {
      set_counter(counter => {
        if (counter > 0) return counter - 1
        clearInterval(interval_id)
      })
    }, 1000)
  }

  return {
    error,
    set_error,
    counter,
    confirm_code,
    send_code
  }
}
