import {useEffect} from 'react'
import {useNavigate} from 'react-router-dom'

import {useTipsContext} from 'lib'

export const useInit = () => {
  const navigate = useNavigate()
  const {is_init, manager} = useTipsContext()

  useEffect(() => {
    if (is_init && !manager) 
      navigate('/manager/login')
  }, [is_init, manager, navigate])
}
