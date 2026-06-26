import {useState, useEffect, useRef} from 'react'
import styled from 'styled-components'

import {useTipsContext, useLang} from 'lib'
import {employee as employee_api} from 'api'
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
  Textarea,
  FilledButton
} from 'components/forms'

export const ShortInfoModal = ({onClose, onSave}) => {
  const {employee, token} = useTipsContext()
  const [name_value, set_name_value] = useState(employee?.name)
  const [is_name_error, set_is_name_error] = useState(false)
  const [text_value, set_text_value] = useState(employee?.client_message)
  const [avatar, set_avatar] = useState()
  const [is_clear, set_is_clear] = useState(false)
  const upload_ref = useRef()
  const {
    title,
    name,
    text,
    save
  } = useLang(lang => lang.employee.short_info_editor)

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
      set_name_error(true)
      is_error = true
    }
    if (is_error)
      return
    const emp_to_update = {
      employee: {
        name: name_value,
        client_message: text_value
      }
    }
    if (is_clear) emp_to_update.employee.avatar = ''
    if (avatar) {
      const data = new FormData()
      data.append('employee[avatar]', avatar)
      await employee_api.upload_avatar(data, token)
    }
    const update_res = await employee_api.update(emp_to_update, token)
    if (update_res.employee)
      onSave(update_res.employee)
    onClose()
  }

  const on_name_change = e => {
    set_name_value(e.target.value)
    set_is_name_error(false)
  }

  const on_avatar_edit = () => {
    if (!upload_ref || !upload_ref.current) return
    upload_ref.current.click()
  }

  const on_upload = e => {
    set_is_clear(false)
    if (e.target.files) {
      set_avatar(e.target.files[0])
    }
  }

  const get_avatar = () => {
    if (is_clear) return '/images/men.png'
    if (avatar)
      return window.URL.createObjectURL(avatar)
    if (employee.avatar_path === '/images/avatar.jpeg')
      return '/images/men.png'
    return employee.avatar_path
  }

  const on_clear = () => {
    set_is_clear(true)
    set_avatar()
    upload_ref.current.value = ''
  }

  return (
    <Back onClick={onClose}>
      <Modal onClick={on_modal_click}>
        <Container>
          <Header>
            <Title>{title}</Title>
            <Close src="/icons/close.svg" onClick={onClose} />
          </Header>
          <AvatarEditor>
            <Avatar src={get_avatar()} />
            <EditButton onClick={on_avatar_edit}>
              <Icon src="/icons/edit-avatar.svg" />
            </EditButton>
            <EditInput type="file" ref={upload_ref} onChange={on_upload} />
            <RemoveButton onClick={on_clear}>
              <Icon src="/icons/remove.svg" />
            </RemoveButton>
          </AvatarEditor>
          <NameField
            placeholder={name}
            value={name_value}
            error={is_name_error}
            onChange={on_name_change}
          />
          <TextField
            placeholder={text}
            value={text_value}
            onChange={e => set_text_value(e.target.value)}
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

const AvatarEditor = styled.div`
  margin-top: 24px;
  display: grid;
  grid-template-columns: 128px 6px 44px 1fr;
  grid-template-rows: 44px 8px 44px 1fr;
`

const Avatar = styled.img`
  grid-column: 1;
  grid-row: 1 / 5;
  width: 128px;
  height: 128px;
  object-fit: cover;
  object-position: center;
  border-radius: 12px;
`

const Icon = styled.img`
  width: 24px;
  height: 24px;
  object-fit: contain;
  cursor: pointer;
`

const IconButton = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: #F1F1F2;
  display: flex;
  justify-content: center;
  align-items: center;
`

const EditButton = styled(IconButton)`
  grid-column: 3;
  grid-row: 1;
`

const EditInput = styled.input`
  grid-column: 4;
  grid-row: 1;
  visibility: hidden;
`

const RemoveButton = styled(IconButton)`
  grid-column: 3;
  grid-row: 3;
`

const NameField = styled(Field)`
  margin-top: 28px;
`

const TextField = styled(Textarea)`
  margin-top: 16px;
`

const Button = styled(FilledButton)`
  margin-top: 131px;

  @media (max-width: 768px) {
    width: auto;
    position: absolute;
    bottom: 34px;
    right: 24px;
    left: 24px;
  }
`

const employee = {
  name: 'Christian KIasenda',
  text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec placerat, ipsum ac auctor ornare, nunc ligula scelerisque eros'
}
