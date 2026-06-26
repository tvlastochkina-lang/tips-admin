import styled from 'styled-components'

import {useCoeff} from 'lib'

export const Line = ({children}) => {
  const {container_ref, coeff} = useCoeff(83)

  return (
    <Container ref={container_ref}>
      <Text>{children}</Text>
      <Svg transform={`scale(${coeff} 1)`} transform-origin="left" width="87" height="7" viewBox="0 0 87 7" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path id="Vector 1061" d="M1 5C15.5714 3.24888 52.9714 0.419077 86 3.10879" stroke="#F86E43" stroke-width="3"/>
      </Svg>
    </Container>
  )
}

const Container = styled.span`
  height: 26px;
  position: relative
`

const Text = styled.span`
  height: 26px;
  line-height: 26px;
  color: #1d1d1e;
  font-size: 24px;
  font-weight: 500;
`

const Svg = styled.svg`
  position: absolute;
  bottom: -9px;
  left: 0;
`
