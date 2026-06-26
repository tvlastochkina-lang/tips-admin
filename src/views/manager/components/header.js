import {useState} from 'react'
import styled from 'styled-components'

import {useLang} from 'lib'
import {
  Container,
  Title,
  MenuIcon
} from 'components/header'
import {LangMenu as LangMenuBase} from 'components'
import {SideMenu} from './side-menu'

export const Header = ({className, current}) => {
  const [is_side, set_is_side] = useState(false)
  const {
    main,
    team,
    statistic,
    information
  } = useLang(lang => lang.manager.header)

  const
    is_main = current === 'main',
    is_team = current === 'team',
    is_statistic = current === 'statistic',
    is_info = current === 'info'

  const title = () => {
    if (is_main) return main
    if (is_team) return team
    if (is_statistic) return statistic
    if (is_info) return information
    return ''
  }

  const on_open = () => {
    set_is_side(true)
  }

  const on_close = () => {
    set_is_side(false)
  }

  return (
    <Container className={className}>
      <MenuIcon src="/icons/menu.svg" onClick={on_open} />
      <Title>{title()}</Title>
      <LangMenu />
      {is_side ? (
        <SideMenu current={current} onClose={on_close} />
      ) : null}
    </Container>
  )
}

const LangMenu = styled(LangMenuBase)`
  margin-right: 40px;
`
