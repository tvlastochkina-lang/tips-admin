import {useState, useEffect} from 'react'
import styled from 'styled-components'

import {useTipsContext} from 'lib'

export const Loader = () => {
  const [is_show, set_is_show] = useState(true)
  const {is_init} = useTipsContext()
  //const is_init = false
  
  useEffect(() => {
    if(is_init) {
      window.setTimeout(() => {
        set_is_show(false)
      }, 1400)
    }
  }, [is_init])

  return (
    <Container isShow={is_show} isInit={is_init}>
      <Image src="/images/loader.webp" />
    </Container>
  )
}

const Container = styled.div`
  ${props => props.isInit ? 'opacity: 0;' : 'opacity: 1;'}
  position: fixed;
  z-index: 100;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  background-color: #ffffff;
  display: ${props => props.isShow ? 'flex' : 'none'};
  justify-content: center;
  align-items: center;
  transition: opacity 600ms 800ms;
`

const Image = styled.img`
  width: 500px;
  height: 302px;
  object-fit: cover;
`
