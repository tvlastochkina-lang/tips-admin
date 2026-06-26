import {useState} from 'react'
import styled from 'styled-components'

import {Option} from './option'

export const Selector = ({className, onCreate}) => {
  return (
    <Container className={className}>
      <Option card={cards[0]} />
      <Option card={cards[1]} />
      <Option card={cards[2]} onSelect={onCreate} />
    </Container>
  )
}

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 24px;
`

const cards = [
  {picture: '/icons/mastercard.svg', text: 'MasterCard ••4644', active: true},
  {picture: '/icons/visa.svg', text: 'Visa ••4644', active: false},
  {picture: '/icons/card.svg', text: 'Add a new card', active: false}
]
