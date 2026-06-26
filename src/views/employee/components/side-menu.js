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
  GearIcon,
  InfoIcon,
  StatisticIcon,
  QRIcon
} from 'components/icons'
import {LangMenu as LangMenuBase} from 'components'

export const SideMenu = ({current, onClose}) => {
  const {
    brand1,
    brand2,
    statistics,
    settings,
    qr_code,
    information,
    exit
  } = useLang(lang => lang.employee.side_bar)
  const navigate = useNavigate()
  const {
    logout_employee,
    is_company
  } = useTipsContext()

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [])

  const
    is_main = current === 'main',
    is_gear = current === 'settings',
    is_qr = current === 'qr',
    is_info = current === 'info',
    to_main = () => navigate('/employee/main'),
    to_gear = () => navigate('/employee/settings'),
    to_qr = () => navigate('/employee/qr'),
    to_info = () => navigate('/employee/info')

  return (
    <Base>
      <Container>
        <Header>
          <Brand><span>{brand1}</span>{brand2}</Brand>
          <Close src="/icons/close_mob.svg" onClick={onClose} />
        </Header>
        <Items>
          {is_company ? (
            <Item onClick={to_main}>
              <StatisticIcon active={is_main} />
              <Text active={is_main}>{statistics}</Text>
            </Item>
          ) : null}
          <Item onClick={to_gear}>
            <GearIcon active={is_gear} />
            <Text active={is_gear}>{settings}</Text>
          </Item>
          {is_company ? (
            <Item onClick={to_qr}>
              <QRIcon active={is_qr} />
              <Text active={is_qr}>{qr_code}</Text>
            </Item>
          ) : null}
        </Items>
        <LangMenu isMob />
        <Footer>
          <Item onClick={to_info}>
            <InfoIcon active={is_info} />
            <Text active={is_info}>{information}</Text>
          </Item>
          <Item onClick={logout_employee}>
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
