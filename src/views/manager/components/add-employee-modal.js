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
  Field,
  FilledButton
} from 'components/forms'

export const AddEmployeeModal = ({onClose, onCreate}) => {
  const {token} = useTipsContext()

  const [name_value, set_name_value] = useState()
  const [is_name_error, set_is_name_error] = useState(false)
  const [phone_value, set_phone_value] = useState()
  const [is_phone_error, set_is_phone_error] = useState(false)

  const {
    title,
    name,
    phone,
    save
  } = useLang(lang => lang.manager.add_employee)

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
    if (!name_value) {
      set_is_name_error(true)
      is_error = true
    }
    if (!phone_value) {
      set_is_phone_error(true)
      is_error = true
    }
    if (is_error)
      return
    const create_res = await manager_api.create_employee({
      employee: {
        name: name_value,
        phone: phone_value
      }
    }, token)
    if (create_res.error) {
      set_is_phone_error(true)
      return
    }
    onCreate()
  }

  const on_name_change = e => {
    set_name_value(e.target.value)
    set_is_name_error(false)
  }

  const on_phone_change = e => {
    set_phone_value(e.target.value)
    set_is_phone_error(false)
  }

  return (
    <Back onClick={onClose}>
      <Modal onClick={on_modal_click}>
        <Container>
          <Header>
            <Title>{title}</Title>
            <Close src="/icons/close.svg" onClick={onClose} />
          </Header>
          <NameField
            placeholder={name}
            value={name_value}
            error={is_name_error}
            onChange={on_name_change}
          />
          <PhoneField
            placeholder={phone}
            value={phone_value}
            error={is_phone_error}
            onChange={on_phone_change}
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

const NameField = styled(Field)`
  margin-top: 24px;
`

const PhoneField = styled(Field)`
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
