import styled from 'styled-components'

import {CheckCircle} from './check-circle'

export const Option = ({card, onSelect}) => {
  return (
    <Container onClick={onSelect}>
      <Icon><img src={card.picture} /></Icon>
      <Text>{card.text}</Text>
      <CheckCircle active={card.active} />
    </Container>
  )
}

const Container = styled.div`
  height: 44px;
  display: flex;
  justify-content: stretch;
  align-items: center;
  cursor: pointer;
`

const Icon = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background: #F6F6F7;
  display: flex;
  justify-content: center;
  align-items: center;
`

const Text = styled.div`
  margin-left: 12px;
  margin-right: 24px;
  flex: 1 0;
  height: 20px;
  line-height: 20px;
  font-size: 18px;
  font-weight: 400;
  color: #1D1D1E;
`
