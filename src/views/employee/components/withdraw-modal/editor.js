import styled from 'styled-components'

import {
  CardCode as CodeBase,
  CardDate as DateBase,
  CardNumber as NumberBase
} from './card'

export const CardEditor = ({className}) => {
  return (
    <Container className={className}>
      <CardNumber />
      <CardDate />
      <CardCode />
    </Container>
  )
}

const Container = styled.div`
  display: grid;
  gap: 16px;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: auto auto;
`

const CardNumber = styled(NumberBase)`
  grid-column: 1 / 3;
  grid-row: 1;
`

const CardDate = styled(DateBase)`
  grid-column: 1;
  grid-row: 2;
`

const CardCode = styled(CodeBase)`
  grid-column: 2;
  grid-row: 2;
`
