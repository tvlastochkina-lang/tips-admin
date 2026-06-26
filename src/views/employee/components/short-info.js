import {useState} from 'react'
import styled from 'styled-components'

import {useTipsContext, useLang} from 'lib'
import {
  Panel,
  Header,
  Title,
  Tool,
  ToolIcon,
  ToolText,
  ToolMobText,
  Paper as PaperBase
} from 'components/panel'
import {ShortInfoModal} from './short-info-modal'

export const ShortInfo = ({className}) => {
  const [is_edit_modal, set_is_edit_modal] = useState(false)
  const {
    title,
    tool,
    mob_tool,
    name,
    text
  } = useLang(lang => lang.employee.short_info)
  const {
    employee,
    set_employee
  } = useTipsContext()

  const on_edit_modal_open = () => {
    set_is_edit_modal(true)
  }

  const on_edit_modal_close = () => {
    set_is_edit_modal(false)
  }

  const get_avatar = () => {
    if (employee.avatar_path === '/images/avatar.jpeg')
      return '/images/men.png'
    return employee.avatar_path
  }

  const on_save = value => set_employee(value)

  return (
    <Panel className={className}>
      <Header>
        <Title>{title}</Title>
        <Tool onClick={on_edit_modal_open}>
          <ToolIcon src="/icons/edit.svg" />
          <ToolText>{tool}</ToolText>
          <ToolMobText>{mob_tool}</ToolMobText>
        </Tool>
      </Header>
      <Paper>
        <Container>
          <Avatar src={get_avatar()} />
          <NameBlock>
            <Label>{name}</Label>
            <Text>{employee.name}</Text>
          </NameBlock>
          <DetailsBlock>
            <Label>{text}</Label>
            <Text>{employee.client_message || '-'}</Text>
          </DetailsBlock>
        </Container>
      </Paper>
      {is_edit_modal ? (
        <ShortInfoModal onClose={on_edit_modal_close} onSave={on_save} />
      ) : null}
    </Panel>
  )
}

const Paper = styled(PaperBase)`
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
`

const Container = styled.div`
  margin: 20px;
  display: grid;
  grid-template-columns: 180px 34px 1fr;
  grid-template-rows: 48px auto;
  row-gap: 21px;

  @media (max-width: 768px) {
    margin: 16px 16px 20px;
    grid-template-columns: 52px 16px 1fr;
    grid-template-rows: auto auto;
    row-gap: 24px;
  }
`

const Avatar = styled.img`
  width: 180px;
  height: 180px;
  object-fit: contain;
  border-radius: 12px;
  grid-row: 1 / 3;
  grid-column: 1;

  @media (max-width: 768px) {
    width: 52px;
    height: 52px;
    object-fit: contain;
    grid-column: 1;
  }
`

const Block = styled.div`
  display: flex;
  flex-direction: column;
`

const Label = styled.div`
  height: 23px;
  line-height: 23px;
  font-size: 16px;
  font-weight: 400;
  color: #9DA1AA;
`

const Text = styled.div`
  margin-top: 2px;
  line-height: 23px;
  max-width: 467px;
  font-size: 16px;
  font-weight: 400;
  color: #272728;
`

const NameBlock = styled(Block)`
  grid-column: 3;
  grid-row: 1;
`

const DetailsBlock = styled(Block)`
  grid-column: 3;
  grid-row: 2;

  @media (max-width: 768px) {
    grid-column: 1 / 4;
    grid-row: 2;
  }
`
