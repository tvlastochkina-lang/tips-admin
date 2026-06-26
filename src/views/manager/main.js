import {useState} from 'react'
import styled from 'styled-components'

import {useLang} from 'lib'
import {useInit} from 'lib/manager/init'
import {
  Root,
  Content,
  Container
} from 'components/page'
import {SideBar} from './components/side-bar'
import {Header} from './components/header'
import {MainInfo as MainInfoBase} from './components/main-info'
import {AdminInfo as AdminInfoBase} from './components/admin-info'
import {ChangePasswordModal} from './components/change-password-modal'

export const Main = () => {
  const [is_change_password, set_is_change_password] = useState(false)
  const {change_password} = useLang(lang => lang.manager.main)
  useInit()

  const open_change_password = () => set_is_change_password(true)
  const close_change_password = () => set_is_change_password(false)

  return (
    <Root>
      <SideBar current={'main'} />
      <Content>
        <Header current={'main'} />
        <Container>
          <MainInfo />
          <AdminInfo />
          <Actions>
            <Action onClick={open_change_password}><Text>{change_password}</Text></Action>
          </Actions>
          {is_change_password ? (
            <ChangePasswordModal onClose={close_change_password} />
          ) : null}
        </Container>
      </Content>
    </Root>
  )
}

const MainInfo = styled(MainInfoBase)`
  margin-top: 30px;
`

const AdminInfo = styled(AdminInfoBase)`
  margin-top: 50px;
`

const Actions = styled.div`
  margin: 26px 0 34px;
  display: flex;

  @media (max-width: 768px) {
    margin: 36px 0 27px;
    flex-direction: column;
    gap: 16px;
    margin-bottom: 32px
  }
`

const Action = styled.div`
  display: flex;
  align-items: center;
  cursor: pointer;
`

const Text = styled.div`
  height: 20px;
  line-height: 20px;
  font-size: 14px;
  font-weight: 400;
  color: #272728;
  text-decoration: underline;
`
