import styled from 'styled-components'

import {useInit} from 'lib/manager/init'
import {
  Root,
  Content,
  Container as ContainerBase
} from 'components/page'
import {SideBar} from './components/side-bar'
import {Header} from './components/header'

export const Info = () => {
  useInit()

  return (
    <Root>
      <SideBar current={'info'} />
      <Content>
        <Header current={'info'} />
        <Container>
        </Container>
      </Content>
    </Root>
  )
}

const Container = styled(ContainerBase)`
  margin-bottom: 40px;
`
