import {useState, useEffect} from 'react'
import styled from 'styled-components'

import {manager as manager_api} from 'api'
import {useTipsContext, useLang} from 'lib'
import {
  Panel,
  Header,
  Title,
  Tool,
  ToolIcon,
  ToolText,
  ToolMobText,
  Lines,
  Line,
  EmptyLine,
  Text,
  Data,
  IconButton
} from 'components/panel'
import {Dialog} from 'components/dialog'
import {AddContactModal} from './add-contact-modal'

export const AdminInfo = ({className}) => {
  const [contacts, set_contacts] = useState()
  const [is_editor, set_is_editor] = useState(false)
  const [remove_id, set_remove_id] = useState()
  const {
    title,
    tool,
    mob_tool,
    empty,
    remove_dialog
  } = useLang(lang => lang.manager.admin_info)
  const {token} = useTipsContext()

  const load_contacts = async () => {
    const managers_res = await manager_api.get_managers(token)
    if (managers_res.contacts)
      set_contacts(managers_res.contacts)
  }

  useEffect(() => {
    if (!token) return
    load_contacts()
  }, [token])

  const open_editor = () => set_is_editor(true)
  const close_editor = () => set_is_editor(false)

  const on_save_editor = () => {
    load_contacts()
    set_is_editor(false)
  }

  const on_remove_contact = id => () => {
    set_remove_id(id)
  }
  const close_remove_dialog = () => set_remove_id()

  const remove_contact = async () => {
    await manager_api.remove_manager(remove_id, token)
    set_remove_id()
    load_contacts()
  }

  return (
    <Panel className={className}>
      <Header>
        <Title>{title}</Title>
        <Tool onClick={open_editor}>
          <ToolIcon src="/icons/add.svg" />
          <ToolText>{tool}</ToolText>
          <ToolMobText>{mob_tool}</ToolMobText>
        </Tool>
      </Header>
      <Lines>
        {contacts && contacts.length > 0 ? contacts.map(person => (
          <Line>
            <Text>{person.name}</Text>
            <Data>{person.phone}</Data>
            <IconButton src="/icons/remove.svg" onClick={on_remove_contact(person.id)} />
          </Line>
        )) : (
          <EmptyLine>{empty}</EmptyLine>
        )}
      </Lines>
      {is_editor ? (
        <AddContactModal
          onClose={close_editor}
          onSave={on_save_editor}
        />
      ) : null}
      {remove_id ? (
        <Dialog
          onClose={close_remove_dialog}
          onCancel={close_remove_dialog}
          onSuccess={remove_contact}
          title={remove_dialog.title}
          text={remove_dialog.text}
          cancel={remove_dialog.cancel}
          success={remove_dialog.success}
        />
      ) : null}
    </Panel>
  )
}
