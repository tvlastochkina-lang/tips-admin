import {useState} from 'react'
import {enqueueSnackbar} from 'notistack'
import {useNavigate} from 'react-router-dom'

import {employee as employee_api} from 'api'
import {useLang} from 'lib'

export const useSignup = () => {
  const [error, set_error] = useState()
  const navigate = useNavigate()
  const {unknown_error} = useLang()

  const signup = async data => {
    const signup_res = await employee_api.signup({employee: data})
    if (signup_res.error?.type === 'USER_NOT_SAVE') {
      set_error(signup_res.error.message.phone)
      return
    }
    if (signup_res.error?.type === 'password') {
      set_error(signup_res.error.message)
      return
    }
    if (signup_res.employee) {
      const employee_string = JSON.stringify(signup_res.employee)
      localStorage.setItem('employee_signup', employee_string)
      navigate('/employee/code')
    }
    if (signup_res.error) {
      enqueueSnackbar(unknown_error, {variant: 'error'})
      console.log(signup_res.error)
    }
  }

  return {
    signup,
    error,
    set_error
  }
}
