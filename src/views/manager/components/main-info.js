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
    fields,
    no_data
  } = useLang(lang => lang.manager.main_info)

  const {company} = useTipsContext()

  const open_editor = () => set_is_editor(true)
  const close_editor = () => set_is_editor(false)

  if (!company) return <></>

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
              <Label>{fields.name}</Label>
              {company.name ? (
                <Text>{company.name}</Text>
              ) : (
                <Empty>{no_data}</Empty>
              )}
            </Block>
            <Block>
              <Label>{fields.type_org}</Label>
              {company.segment ? (
                <Text>{company.segment}</Text>
              ) : (
                <Empty>{no_data}</Empty>
              )}
            </Block>
            <Block>
              <Label>{fields.type_tips}</Label>
              {company.type_tips ? (
                <Text>{company.type_tips}</Text>
              ) : (
                <Empty>{no_data}</Empty>
              )} 
            </Block>
          </Row>
          <Row>
            <Block>
              <Label>{fields.website}</Label>
              {company.website ? (
                <Text>{company.website}</Text>
              ) : (
                <Empty>{no_data}</Empty>
              )}
            </Block>
            <Block>
              <Label>{fields.email}</Label>
              {company.email ? (
                <Text>{company.email}</Text>
              ) : (
                <Empty>{no_data}</Empty>
              )}
            </Block>
            <Block>
              <Label>{fields.phone}</Label>
              {company.phone ? (
                <Text>{company.phone}</Text>
              ) : (
                <Empty>{no_data}</Empty>
              )}
            </Block>
          </Row>
          <Row>
            <Block>
              <Label>{fields.country}</Label>
              {company.country ? (
                <Text>{company.country}</Text>
              ) : (
                <Empty>{no_data}</Empty>
              )}
            </Block>
            <Block>
              <Label>{fields.city}</Label>
              {company.city ? (
                <Text>{company.city}</Text>
              ) : (
                <Empty>{no_data}</Empty>
              )}
            </Block>
            <Block>
              <Label>{fields.address}</Label>
              {company.address ? (
                <Text>{company.address}</Text>
              ) : (
                <Empty>{no_data}</Empty>
              )}
            </Block>
          </Row>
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

const Empty = styled.div`
  margin-top: 2px;
  line-height: 23px;
  max-width: 467px;
  font-size: 16px;
  font-weight: 400;
  color: #9DA1AA;

  @media (max-width: 768px) {
    height: 20px;
    font-size: 14px;
  }
`
