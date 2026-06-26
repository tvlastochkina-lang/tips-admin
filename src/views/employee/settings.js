import {useState} from 'react'
import styled from 'styled-components'

import {employee as employee_api} from 'api'
import {useTipsContext, useLang} from 'lib'
import {
  Root,
  Content,
  Container
} from 'components/page'
import {Dialog} from 'components/dialog'
import {SideBar} from './components/side-bar'
import {Header} from './components/header'
import {ShortInfo as ShortInfoBase} from './components/short-info'
import {MainInfo as MainInfoBase} from './components/main-info'
import {ChangePasswordModal} from './components/change-password-modal'
import {useInit} from 'lib/employee/init'

export const Settings = () => {
  const {employee, token, logout_employee} = useTipsContext()
  const [is_change_password, set_is_change_password] = useState(false)
  const [is_remove_dialog, set_is_remove_dialog] = useState(false)
  const {
    change_password,
    remove
  } = useLang(lang => lang.employee.settings)
  const remove_dialog = useLang(lang => lang.employee.remove_dialog)
  useInit()

  const open_change_password = () => set_is_change_password(true)
  const close_change_password = () => set_is_change_password(false)
  const open_remove_dialog = () => set_is_remove_dialog(true)
  const close_remove_dialog = () => set_is_remove_dialog(false)

  const on_remove = async () => {
    const remove_res = await employee_api.remove(token)
    close_remove_dialog()
    logout_employee()
  }

  if (!employee) return <></>

  return (
    <Root>
      <SideBar current={'settings'} />
      <Content>
        <Header current={'settings'} />
        <Container>
          <ShortInfo />
          <MainInfo />
          <Actions>
            <Action onClick={open_change_password}><Text>{change_password}</Text></Action>
            <DeleteAction onClick={open_remove_dialog}><Icon src="/icons/remove.svg" /><Text>{remove}</Text></DeleteAction>
          </Actions>
          {is_change_password ? (
            <ChangePasswordModal onClose={close_change_password} />
          ) : null}
          {is_remove_dialog ? (
            <Dialog
              onClose={close_remove_dialog}
              onCancel={close_remove_dialog}
              onSuccess={on_remove}
              title={remove_dialog.title}
              text={remove_dialog.text}
              cancel={remove_dialog.cancel}
              success={remove_dialog.success}
            />
          ) : null}
        </Container>
      </Content>
    </Root>
  )
}

const ShortInfo = styled(ShortInfoBase)`
  margin-top: 38px;
`

const MainInfo = styled(MainInfoBase)`
  margin-top: 30px;
`

const Actions = styled.div`
  margin-top: 26px;
  margin-left: 3px;
  display: flex;

  @media (max-width: 768px) {
    margin-top: 40px;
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

const DeleteAction = styled(Action)`
  margin-left: 27px;

  @media (max-width: 768px) {
    margin-left: 0;
  }
`

const Icon = styled.img`
  width: 24px;
  height: 24px;
  object-fit: contain;
  margin-right: 6px;
`

const Text = styled.div`
  height: 20px;
  line-height: 20px;
  font-size: 14px;
  font-weight: 400;
  color: #272728;
  text-decoration: underline;
`
