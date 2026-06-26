import {
  Root,
  Content,
  Container
} from 'components/page'
import {SideBar} from './components/side-bar'
import {Header} from './components/header'
import {useInit} from 'lib/employee/init'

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
