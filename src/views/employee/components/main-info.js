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
import {MainInfoModal} from './main-info-modal'

export const MainInfo = ({className}) => {
  const [is_editor, set_is_editor] = useState(false)
  const {
    title,
    tool,
    mob_tool,
    fields
  } = useLang(lang => lang.employee.main_info)

  const {
    is_company,
    employee,
    company
  } = useTipsContext()

  const open_editor = () => set_is_editor(true)
  const close_editor = () => set_is_editor(false)

  return (
    <Panel className={className}>
      <Header>
        <Title>{title}</Title>
        <Tool onClick={open_editor}>
          <ToolIcon src="/icons/edit.svg" />
          <ToolText>{tool}</ToolText>
          <ToolMobText>{mob_tool}</ToolMobText>
        </Tool>
      </Header>
      <Paper>
        <Container>
          <Row>
            <Block>
              <Label>{fields.contacts.phone}</Label>
              <Text>{company.phone || '-'}</Text>
            </Block>
            <Block>
              <Label>{fields.contacts.email}</Label>
              <Text>{company.email || '-'}</Text>
            </Block>
            <Block>
              <Label>{fields.contacts.website}</Label>
              <Text>{company.website || '-'}</Text>
            </Block>
          </Row>
          {is_company ? (
            <>
              <Row>
                <Block>
                  <Label>{fields.org.name}</Label>
                  <Text>{company.name || '-'}</Text>
                </Block>
                <Block>
                  <Label>{fields.org.type}</Label>
                  <Text>{company.segment || '-'}</Text>
                </Block>
                <Block>
                  <Label>{fields.org.position}</Label>
                  <Text>{employee.position || '-'}</Text>
                </Block>
              </Row>
              <Row>
                <Block>
                  <Label>{fields.geo.country}</Label>
                  <Text>{company.country || '-'}</Text>
                </Block>
                <Block>
                  <Label>{fields.geo.city}</Label>
                  <Text>{company.city || '-'}</Text>
                </Block>
                <Block>
                  <Label>{fields.geo.address}</Label>
                  <Text>{company.address || '-'}</Text>
                </Block>
              </Row>
            </>
          ) : null}
        </Container>
      </Paper>
      {is_editor ? (
        <MainInfoModal onClose={close_editor} />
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
  margin: 35px 31px 33px 29px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 25px;

  @media (max-width: 768px) {
    margin: 16px 16px 20px;
    gap: 12px;
  }
`

const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  column-gap: 12px;

  @media (max-width: 768px) {
    display: flex;
    flex-direction: column;
    gap: 12px;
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

  @media (max-width: 768px) {
    height: 20px;
    font-size: 14px;
  }
`

const Text = styled.div`
  margin-top: 2px;
  line-height: 23px;
  max-width: 467px;
  font-size: 16px;
  font-weight: 400;
  color: #272728;

  @media (max-width: 768px) {
    height: 20px;
    font-size: 14px;
  }
`
