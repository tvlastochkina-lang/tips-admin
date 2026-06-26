import {useState, useEffect} from 'react'
import {enqueueSnackbar} from 'notistack'
import {useNavigate} from 'react-router-dom'

import {useTipsContext, useLang} from 'lib'
import {employee as employee_api} from 'api'

export const useLogin = () => {
  const [error, set_error] = useState()
  const navigate = useNavigate()
  const {
    employee,
    set_employee,
    set_company,
    set_token
  } = useTipsContext()

  const lang = useLang()
  const {unknown_error} = lang

  useEffect(() => {
    if (employee)
      navigate('/employee/main')
  }, [employee])

  const login = async data => {
    const login_res = await employee_api.login({employee: data})
    if (login_res.error?.type === 'USER_SIGNIN') {
      set_error(login_res.error.message)
      return
    }
    if (login_res.error?.type === 'USER_NOT_FOUND') {
      set_error(login_res.error.message)
      return
    }
    if (login_res.error) {
      enqueueSnackbar(unknown_error, {variant: 'error'})
    }
    if (login_res.employee) {
      set_employee(login_res.employee)
      set_company(login_res.company)
      set_token(login_res.employee.jwt)
      localStorage.removeItem('manager_token')
      localStorage.setItem('employee_token', login_res.employee.jwt)
    }
  }

  const to_signup = () => {
    navigate('/employee/signup')
  }

  const to_restore = () => {
    navigate('/employee/send-restore')
  }

  return {
    login,
    to_signup,
    to_restore,
    error,
    set_error
  }
}
