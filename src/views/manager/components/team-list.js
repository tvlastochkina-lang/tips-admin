import {useState} from 'react'
import styled from 'styled-components'

import {useLang} from 'lib'
import {OutboxButton} from 'components/forms'
import {QRModal} from './qr-modal'
import {Dialog} from 'components/dialog'

export const TeamList = ({className, employees}) => {
  const [is_qr_code_modal, set_is_qr_code_modal] = useState(false)
  const [is_remove_dialog, set_is_remove_dialog] = useState(false)
  const {
    add,
    fields,
    copy_link,
    open_qr,
    empty,
    remove_dialog
  } = useLang(lang => lang.manager.team)

  const open_qr_code_modal = () => {
    set_is_qr_code_modal(true)
  }

  const close_qr_code_modal = () => {
    set_is_qr_code_modal(false)
  }

  const open_remove_dialog = () => {
    set_is_remove_dialog(true)
  }

  const close_remove_dialog = () => {
    set_is_remove_dialog(false)
  }

  if (!employees || employees.length === 0)
    return <Empty>{empty}</Empty>

  return (
    <>
      <Items className={className}>
        {employees.map(person => (
          <Item>
            <Container>
              <Header>
                <HeaderText>{person.name}</HeaderText>
                <RemoveButton onClick={open_remove_dialog} src="/icons/trash.svg" />
                {person.active ? (
                  <OkIcon src="/icons/ok.svg" />
                ) : (
                  <TimeIcon src="/icons/time.svg" />
                )}
              </Header>
              <Fields>
                <Field>
                  <FieldLabel>{fields.phone}</FieldLabel>
                  <FieldValue>{person.phone}</FieldValue>
                </Field>
                <Field>
                  <FieldLabel>{fields.id}</FieldLabel>
                  <FieldValue>{person.id}</FieldValue>
                </Field>
                <Field>
                  <FieldLabel>{fields.date}</FieldLabel>
                  <FieldValue>{person.date}</FieldValue>
                </Field>
              </Fields>
              <Buttons>
                <CopyButton>{copy_link}</CopyButton>
                <QRButton onClick={open_qr_code_modal}>{open_qr}</QRButton>
              </Buttons>
            </Container>
          </Item>
        ))}
      </Items>
      {is_qr_code_modal ? (
        <QRModal onClose={close_qr_code_modal} />
      ) : null}
      {is_remove_dialog ? (
        <Dialog
          onClose={close_remove_dialog}
          onCancel={close_remove_dialog}
          onSuccess={close_remove_dialog}
          title={remove_dialog.title}
          text={remove_dialog.text}
          cancel={remove_dialog.cancel}
          success={remove_dialog.success}
        />
      ) : null}
    </>
  )
}

const Items = styled.div`
  display: none;

  @media (max-width: 768px) {
    display: flex;
    flex-direction: column;
    gap: 8px;
    align-items: stretch;
  }
`

const Item = styled.div`
  border-radius: 14px;
  border: 1px solid #F1F1F2;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: stretch;
`

const Container = styled.div`
  margin: 12px 20px 16px 24px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
`

const Header = styled.div`
  display: flex;
  justify-content: stretch;
  align-items: center;
`

const Text = styled.div`
  height: 20px;
  line-height: 20px;
  font-size: 14px;
  font-weight: 400;
`

const HeaderText = styled(Text)`
  flex: 1 0;
  color: #272728;
`

const Icon = styled.img`
  width: 24px;
  height: 24px;
  object-fit: contain;
`

const IconButton = styled(Icon)`
  cursor: pointer;
`

const RemoveButton = styled(IconButton)``

const OkIcon = styled(Icon)`
  margin-left: 8px;
`

const TimeIcon = styled(Icon)`
  margin-left: 8px;
`

const Fields = styled.div`
  margin-top: 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: stretch;
`

const Field = styled.div`
  display: flex;
  justify-content: stretch;
  align-items: center;
`

const FieldLabel = styled(Text)`
  flex: 1 0;
  color: #9DA1AA;
`

const FieldValue = styled(Text)`
  color: #272728;
`

const Buttons = styled.div`
  margin-top: 20px;
  display: flex;
  justify-content: stretch;
  align-items: center;
  gap: 12px;
`

const CopyButton = styled(OutboxButton)`
  flex: 1 0;
`

const QRButton = styled(OutboxButton)`
  flex: 1 0;
`

const Empty = styled.div`
  margin-top: 28px;
`
