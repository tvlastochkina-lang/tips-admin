import {createRoot} from 'react-dom/client'
import {
  Routes,
  Route,
  BrowserRouter,
  Navigate
} from 'react-router-dom'
import {SnackbarProvider} from 'notistack'

import 'style/normalize.css'
import 'react-calendar/dist/Calendar.css'

import {GlobalStyle} from 'components'
import {Loader} from 'components/loader'
import {TipsProvider} from 'lib'
import {employee_routes, manager_routes} from 'views'

createRoot(document.getElementById('root'))
  .render(
    <>
      <GlobalStyle />
        <BrowserRouter>
          <TipsProvider>
            <Loader />
            <Routes>
              {employee_routes()}
              {manager_routes()}
              <Route path="*" element={<Navigate to="/employee/login" replace />} />
            </Routes>
          </TipsProvider>
        </BrowserRouter>
      <SnackbarProvider />
    </>
  )
