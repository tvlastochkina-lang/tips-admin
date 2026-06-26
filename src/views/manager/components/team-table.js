import {useState} from 'react'
import styled from 'styled-components'

import {manager as manager_api} from 'api'
import {
  useTipsContext,
  useLang,
  to_date
} from 'lib'
import {
  Table,
  Head,
  HeadRow,
  HeadCell,
  Body,
  Row,
  Cell,
  Link as LinkBase,
  Status,
  ActionImg,
  Action,
  ActionText as ActionTextBase,
  Empty as EmptyBase
} from 'components/table'
import {AddEmployeeModal} from './add-employee-modal'
import {QRModal} from './qr-modal'
import {Dialog} from 'components/dialog'

export const TeamTable = ({className, employees, onRemove, onCreate}) => {
  const [is_qr_code_modal, set_is_qr_code_modal] = useState(false)
  const [is_add_modal, set_is_add_modal] = useState(false)
  const [copy_id, set_copy_id] = useState()
  const [remove_id, set_remove_id] = useState()
  const {token} = useTipsContext()
  const {
    add,
    fields,
    copy_link,
    open_qr,
    accepted,
    not_confirmed,
    empty,
    copied,
    remove_dialog
  } = useLang(lang => lang.manager.team)

  const open_qr_code_modal = () => {
    set_is_qr_code_modal(true)
  }

  const close_qr_code_modal = () => {
    set_is_qr_code_modal(false)
  }

  const open_add_modal = () => {
    set_is_add_modal(true)
  }

  const close_add_modal = () => {
    set_is_add_modal(false)
  }

  const open_remove_dialog = id => () => {
    set_remove_id(id)
  }

  const close_remove_dialog = () => {
    set_remove_id()
  }

  const on_remove_employee = async () => {
    await manager_api.remove_employee(remove_id, token)
    set_remove_id()
    onRemove()
  }

  const on_create = () => {
    close_add_modal()
    onCreate()
  }

  if (!employees || employees.length === 0)
    return <Empty>{empty}</Empty>

  const on_copy_click = person => () => {
    navigator.clipboard.writeText(person.pay_link)
    set_copy_id(person.id)
    window.setTimeout(() => {
      set_copy_id()
    }, 2000)
  }

  return (
    <>
      <Table cellspacing="0" cellpadding="0" className={className}>
        <Head>
          <HeadRow>
            <HeadCell>{fields.name}</HeadCell>
            <HeadCell>{fields.phone}</HeadCell>
            <HeadCell>{fields.id}</HeadCell>
            <HeadCell>{fields.date}</HeadCell>
            <HeadCell colspan="4">
              <Action onClick={open_add_modal}>
                <img src="/icons/add.svg" />
                <ActionText>{add}</ActionText>
              </Action>
            </HeadCell>
          </HeadRow>
        </Head>
        <Body>
          {employees.map(person => (
            <Row>
              <Cell>{person.name}</Cell>
              <Cell>{person.phone}</Cell>
              <Cell>{person.id}</Cell>
              <Cell>{to_date(person.created_at)}</Cell>
              <Link align="right" onClick={on_copy_click(person)}>
                {copy_id === person.id ? (
                  <Tip>{copied}</Tip>
                ) : null}
                {copy_link}
              </Link>
              <Link align="right" onClick={open_qr_code_modal}>{open_qr}</Link>
              <StatusCell align="right">
                {person.active ? (
                  <>
                    <Status success>{accepted}</Status>
                  </>
                ) : (
                  <>
                    <Status error>{not_confirmed}</Status>
                  </>
                )}
              </StatusCell>
              <LastCell align="right" onClick={open_remove_dialog(person.id)}>
                <ActionImg src="/icons/trash.svg" />
              </LastCell>
            </Row>
          ))}
        </Body>
      </Table> 
      {is_add_modal ? (
        <AddEmployeeModal onClose={close_add_modal} onCreate={on_create} />
      ) : null}
      {is_qr_code_modal ? (
        <QRModal onClose={close_qr_code_modal} />
      ) : null}
      {remove_id ? (
        <Dialog
          onClose={close_remove_dialog}
          onCancel={close_remove_dialog}
          onSuccess={on_remove_employee}
          title={remove_dialog.title}
          text={remove_dialog.text}
          cancel={remove_dialog.cancel}
          success={remove_dialog.success}
        />
      ) : null}
    </>
  )
}

const Link = styled(LinkBase)`
  width: 120px;
  position: relative;
`

const Tip = styled.div`
  position: absolute;
  right: 0;
  top: -10px;
  width: 80px;
  height: 24px;
  line-height: 24px;
  border-radius: 12px;
  text-align: center;
  background-color: #272728;
  color: #ffffff;
  font-size: 14px;
  font-weight: 400;
`

const StatusCell = styled(Cell)`
  width: 240px;
`

const LastCell = styled(Cell)`
  text-align: right;
  width: 60px;
`

const Icon = styled.img`
  margin-top: 20px;
  width: 24px;
  height: 24px;
  object-fit: contain;
`

const OkIcon = styled(Icon)`
  margin-left: 8px;
`

const TimeIcon = styled(Icon)`
  margin-left: 8px;
`

const ActionText = styled(ActionTextBase)`
  margin-top: 4px;
`

const Empty = styled(EmptyBase)`
  margin-top: 28px;
`
