import styled from 'styled-components'

import {useLang} from 'lib'

import {
  Container,
  Currency,
  Input
} from './field'

export const AmountField = ({className}) => {
  const {currency} = useLang()

  return (
    <Container className={className}>
      <Currency>{currency}</Currency>
      <Input placeholder="0.00" />
    </Container>
  )
}
