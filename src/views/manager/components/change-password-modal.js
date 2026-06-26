import {useState, useEffect} from 'react'
import styled from 'styled-components'

import {manager as manager_api} from 'api'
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

  const [old_password, set_old_password] = useState()
  const [is_old_error, set_is_old_error] = useState(false)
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
    if (!old_password) {
      set_is_old_error(true)
      is_error = true
    }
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
    const create_res = await manager_api.create_manager({
      contact: {
        name: name_value,
        phone: phone_value
      }
    }, token)
    if (create_res.company)
      set_company(create_res.company)

    onClose()
  }

  const on_old_change = () => {
    set_old_password(e.target.value)
    set_is_old_error(false)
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
          <CurrentField
            placeholder={current}
            value={old_password}
            error={is_old_error}
            onChange={on_old_change}
          />
          <PasswordField
            placeholder={password}
            value={new_password}
            error={is_new_error || is_same_error}
            onChange={on_new_change}
          />
          <RepeatField
            placeholder={repeat}
            value={repeat_new}
            error={is_repeat_error || is_same_error}
            onChange={on_repeat_change}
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
