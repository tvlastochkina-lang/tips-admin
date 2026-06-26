import {
  useState,
  useEffect,
  createContext,
  useContext
} from 'react'
import {useNavigate, useLocation} from 'react-router-dom'

import {
  employee as employee_api,
  manager as manager_api
} from 'api'
import {lang as en} from 'lang/en-US'
import {lang as tr} from 'lang/tr-TR'

const is_employee_main_path = path => {
  return path === '/employee/main'
    || path === '/employee/settings'
    || path === '/employee/qr'
    || path === '/employee/info'
}

const is_manager_main_path = path => {
  return path === '/manager/main'
    || path === '/manager/team'
    || path === '/manager/statistic'
    || path === '/manager/info'
}

export const TipsProvider = ({children}) => {
  const [token, set_token] = useState()
  const [employee, set_employee] = useState()
  const [manager, set_manager] = useState()
  const [company, set_company] = useState()
  const [is_init, set_is_init] = useState(false)
  const [is_employee, set_is_employee] = useState(false)
  const [is_manager, set_is_manager] = useState(false)
  const [is_company, set_is_company] = useState(false)
  const [lang, set_lang] = useState(en)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    set_is_employee(!!employee)
    if (employee) set_is_init(true)
  }, [employee])

  useEffect(() => {
    set_is_company(!!company)
  }, [company])

  useEffect(() => {
    set_is_manager(!!manager)
    if (manager) set_is_init(true)
  }, [manager])

  useEffect(() => {
    const employee_token = localStorage.getItem('employee_token')
    const manager_token = localStorage.getItem('manager_token')
    if (!employee_token && !manager_token) {
      set_is_init(true)
    }
    if (employee_token) {
      (async () => {
          try {
            const loaded_employee = await employee_api.employee(employee_token)
            if (loaded_employee.employee) {
              set_employee(loaded_employee.employee)
              set_company(loaded_employee.company)
              set_token(employee_token)
              console.log(location)
              if (!is_employee_main_path(location.pathname))
                navigate('/employee/main')
            } else {
              localStorage.removeItem('employee_token')
              set_is_init(true)
            }
          } catch (error) {
            localStorage.removeItem('employee_token')
            set_is_init(true)
          }
      })()
    }
    if (manager_token) {
      (async () => {
          try {
            const loaded_manager = await manager_api.manager(manager_token)
            if (loaded_manager.manager) {
              set_manager(loaded_manager.manager)
              set_company(loaded_manager.company)
              set_token(manager_token)
              if (!is_manager_main_path(location.pathname))
                navigate('/manager/main')
            } else {
              localStorage.removeItem('manager_token')
              set_is_init(true)
            }
          } catch (error) {
            localStorage.removeItem('manager_token')
            set_is_init(true)
          }
      })()
    }

    const storage_lang = localStorage.getItem('storage_lang')
    if (storage_lang) {
      switch (storage_lang) {
        case 'en-US': {
          set_lang(en)
          return
        }
        case 'tr-TR': {
          set_lang(tr)
          return
        }
      }
    } else {
      const browser_lang = navigator.language || navigator.userLanguage
      switch (browser_lang) {
        case 'en-US': {
          set_lang(en)
          return
        }
        case 'tr-TR': {
          set_lang(tr)
          return
        }
      }
    }
  }, [])

  const select_lang = current_lang => {
    switch (current_lang) {
      case 'en-US': {
        set_lang(en)
        return
      }
      case 'tr-TR': {
        set_lang(tr)
        return
      }
    }
  }

  const employee_send_phone_confirm = async data => {
    const send_res = await employee_api.send_phone_confirm({employee: data})
    return send_res
  }

  const employee_phone_confirm = async data => {
    const confirm_res = await employee_api.phone_confirm({employee: data})
    return confirm_res
  }

  const logout_employee = () => {
    set_employee()
    localStorage.removeItem('employee_token')
    navigate('/employee/login')
  }

  const logout_manager = () => {
    set_manager()
    set_company()
    localStorage.removeItem('manager_token')
    navigate('/employee/login')
  }

  const reload_employee = async () => {
  }

  const reload_company = async () => {
    const loaded_company = await manager_api.company(token)
    if (loaded_company.company)
      set_company(loaded_company.company)
  }

  const value = {
    token,
    set_token,
    employee,
    set_employee,
    manager,
    set_manager,
    is_init,
    is_employee,
    is_manager,
    is_company,
    lang,
    select_lang,
    logout_employee,
    logout_manager,
    company,
    set_company,
    reload_company
  }

  return (
    <TipsContext.Provider value={value}>
      {children}
    </TipsContext.Provider>
  )
}

const TipsContext = createContext()
export const useTipsContext = () => useContext(TipsContext)
