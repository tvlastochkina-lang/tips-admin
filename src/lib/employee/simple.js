import {useEffect} from 'react'
import {useNavigate} from 'react-router-dom'

import {useTipsContext} from 'lib'

export const useSimple = () => {
  const navigate = useNavigate()
  const {is_company} = useTipsContext()

  useEffect(() => {
    if (!is_company) 
      navigate('/employee/settings')
  }, [is_company, navigate])
}
