import {useEffect} from 'react'
import {useNavigate} from 'react-router-dom'

import {useTipsContext} from 'lib'

export const useInit = () => {
  const navigate = useNavigate()
  const {is_init, employee} = useTipsContext()

  useEffect(() => {
    if (is_init && !employee) 
      navigate('/employee/login')
  }, [is_init, employee, navigate])
}
