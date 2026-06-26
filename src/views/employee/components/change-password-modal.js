import {useState, useEffect} from 'react'
import styled from 'styled-components'

import {employee as employee_api} from 'api'
import {useTipsContext, useLang} from 'lib'
import {
  Back,
  Modal as ModalBase,
  Container,
  Header,
  Title,
  Close
} from 'components/modal'
import {
  Password,
  FilledButton
} from 'components/forms'

export const ChangePasswordModal = ({onClose}) => {
  const {token} = useTipsContext()
  const [new_password, set_new_password] = useState()
  const [is_new_error, set_is_new_error] = useState(false)
  const [repeat_new, set_repeat_new] = useState()
  const [is_repeat_error, set_is_repeat_error] = useState(false)
  const [is_same_error, set_is_same_error] = useState(false)
  const {
    title,
    current,
    password,
    repeat,
    save
  } = useLang(lang => lang.employee.change_password)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [])

  const on_modal_click = e => {
    e.stopPropagation()
  }

  const on_save = async () => {
    let is_error = false
    if (!new_password) {
      set_is_new_error(true)
      is_error = true
    }
    if (!repeat_new) {
      set_is_repeat_error(true)
      is_error = true
    }
    if (new_password !== repeat_new) {
      set_is_same_error(true)
      is_error = true
    }
    if (is_error)
      return
    const change_res = await employee_api.update({
      employee: {
        password: new_password,
        confirm_password: repeat_new
      }
    }, token)

    //if (!change_res.employee)

    onClose()
  }

  const on_new_change = () => {
    set_new_password(e.target.value)
    set_is_new_error(false)
    set_is_same_error(false)
  }

  const on_repeat_change = () => {
    set_repeat_new(e.target.value)
    set_is_repeat_error(false)
    set_is_same_error(false)
  }

  return (
    <Back onClick={onClose}>
      <Modal onClick={on_modal_click}>
        <Container>
          <Header>
            <Title>{title}</Title>
            <Close src="/icons/close.svg" onClick={onClose} />
          </Header>
          <PasswordField
            placeholder={password}
            value={new_password}
            error={is_new_error || is_same_error}
            onChange={e => set_new_password(e.target.value)}
          />
          <RepeatField
            placeholder={repeat}
            value={repeat_new}
            error={is_repeat_error || is_same_error}
            onChange={e => set_repeat_new(e.target.value)}
          />
          <Button success onClick={on_save}>{save}</Button>
        </Container>
      </Modal>
    </Back>
  )
}

const Modal = styled(ModalBase)`
  width: 528px;

  @media (max-width: 768px) {
    width: auto;
  }
`

const CurrentField = styled(Password)`
  margin-top: 24px;

  @media (max-width: 768px) {
    margin-top: 37px;
  }
`

const PasswordField = styled(Password)`
  margin-top: 16px;
`

const RepeatField = styled(Password)`
  margin-top: 16px;
`

const Button = styled(FilledButton)`
  margin-top: 48px;

  @media (max-width: 768px) {
    width: auto;
    position: absolute;
    bottom: 34px;
    right: 24px;
    left: 24px;
  }
`
