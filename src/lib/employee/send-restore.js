import {useState, useEffect} from 'react'
import {useNavigate} from 'react-router-dom'

import {useTipsContext} from 'lib'
import {employee as employee_api} from 'api'

export const useSendRestore = () => {
  const [error, set_error] = useState()
  const navigate = useNavigate()

  const {employee} = useTipsContext()

  useEffect(() => {
    if (employee)
      navigate('/employee/main')
  }, [employee])

  const send_restore = async phone => {
    const reset_res = await employee_api.reset_password({
      employee: {
        phone
      }
    })
    if (reset_res.error?.type === 'USER_NOT_FOUND') {
      set_error(reset_res.error.message)
      return
    }
    localStorage.setItem('restore_password_phone', phone)
    navigate('/employee/restore')
  }

  return {
    error,
    set_error,
    send_restore
  }
}
