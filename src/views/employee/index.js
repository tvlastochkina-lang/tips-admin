import {
  Route
} from 'react-router-dom'

import {Code} from './code'
import {LogIn} from './login'
import {SendRestore} from './send-restore'
import {SignUp} from './signup'
import {Main} from './main'
import {Settings} from './settings'
import {QR} from './qr'
import {Info} from './info'

export const employee_routes = () => {
  return (
    <Route path="employee">
      <Route path="login" element={<LogIn />} />
      <Route path="signup" element={<SignUp />} />
      <Route path="send-restore" element={<SendRestore />} />
      <Route path="code" element={<Code />} />
      <Route path="main" element={<Main />} />
      <Route path="settings" element={<Settings />} />
      <Route path="qr" element={<QR />} />
      <Route path="info" element={<Info />} />
    </Route>
  )
}
