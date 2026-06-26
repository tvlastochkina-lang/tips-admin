import {
  Route
} from 'react-router-dom'

import {LogIn} from './login'
import {Main} from './main'
import {Team} from './team'
import {Statistic} from './statistic'
import {Info} from './info'

export const manager_routes = () => {
  return (
    <Route path="manager">
      <Route path="login" element={<LogIn />} />
      <Route path="main" element={<Main />} />
      <Route path="team" element={<Team />} />
      <Route path="statistic" element={<Statistic />} />
      <Route path="info" element={<Info />} />
    </Route>
  )
}
