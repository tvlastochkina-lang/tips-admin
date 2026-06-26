import {useState, useEffect} from 'react'
import {enqueueSnackbar} from 'notistack'
import {useNavigate} from 'react-router-dom'

import {useTipsContext, useLang} from 'lib'
import {manager as manager_api} from 'api'

export const useLogin = () => {
  const [error, set_error] = useState()
  const navigate = useNavigate()
  const {
    manager,
    set_manager,
    set_token,
    set_company
  } = useTipsContext()
  const {unknown_error} = useLang()

  useEffect(() => {
    if (manager)
      navigate('/manager/main')
  }, [manager])

  const login = async data => {
    const login_res = await manager_api.login({manager: data})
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
    if (login_res.manager) {
      set_manager(login_res.manager)
      set_token(login_res.manager.jwt)
      set_company(login_res.company)
      localStorage.removeItem('employee_token')
      localStorage.setItem('manager_token', login_res.manager.jwt)
    }
  }

  return {
    login,
    error,
    set_error
  }
}
