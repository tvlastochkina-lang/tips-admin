import {useEffect} from 'react'
import styled from 'styled-components'
import {useNavigate} from 'react-router-dom'

import {useTipsContext, useLang} from 'lib'
import {
  Base,
  Container,
  Header,
  Brand,
  Close,
  Items,
  Footer,
  Item,
  Text
} from 'components/side-menu'
import {
  ExitIcon,
  HomeIcon,
  InfoIcon,
  StatisticIcon,
  TeamIcon
} from 'components/icons'
import {LangMenu as LangMenuBase} from 'components'

export const SideMenu = ({current, onClose}) => {
  const {
    brand1,
    brand2,
    home,
    team,
    statistic,
    information,
    exit
  } = useLang(lang => lang.manager.side_bar)
  const navigate = useNavigate()
  const {logout_manager} = useTipsContext()

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [])

  const
    is_main = current === 'main',
    is_team = current === 'team',
    is_statistic = current === 'statistic',
    is_info = current === 'info',
    to_main = () => navigate('/manager/main'),
    to_team = () => navigate('/manager/team'),
    to_statistic = () => navigate('/manager/statistic'),
    to_info = () => navigate('/manager/info')

  return (
    <Base>
      <Container>
        <Header>
          <Brand><span>{brand1}</span>{brand2}</Brand>
          <Close src="/icons/close_mob.svg" onClick={onClose} />
        </Header>
        <Items>
          <Item onClick={to_main}>
            <HomeIcon active={is_main} />
            <Text active={is_main}>{home}</Text>
          </Item>
          <Item onClick={to_team}>
            <TeamIcon active={is_team} />
            <Text active={is_team}>{team}</Text>
          </Item>
          <Item onClick={to_statistic}>
            <StatisticIcon active={is_statistic} />
            <Text active={is_statistic}>{statistic}</Text>
          </Item>
        </Items>
        <LangMenu isMob />
        <Footer>
          <Item onClick={to_info}>
            <InfoIcon active={is_info} />
            <Text active={is_info}>{information}</Text>
          </Item>
          <Item onClick={logout_manager}>
            <ExitIcon />
            <Text>{exit}</Text>
          </Item>
        </Footer>
      </Container>
    </Base>
  )
}

const LangMenu = styled(LangMenuBase)`
  margin-bottom: 24px;
`
