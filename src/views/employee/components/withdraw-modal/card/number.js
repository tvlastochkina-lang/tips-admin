import {useState} from 'react'
import styled from 'styled-components'

import {useLang} from 'lib'
import {
  Container,
  Placeholder,
  Input as InputBase
} from './base'

export const CardNumber = ({className}) => {
  const {number} = useLang(lang => lang.employee.create_modal.card)
  const [focused, set_focused] = useState(false)
  const [card_number, set_card_number] = useState('')

  const on_number_change = e => {
    const {value} = e.target
    const digits = value
      .replace(/\D/g,'')
    const parts = digits
      .match(/.{1,4}/g)
    const valid = parts && parts.length > 0 ? parts.join(' ') : ''
    set_card_number(valid)
  }

  return (
    <Container className={className} focused={focused}>
      <Placeholder focused={focused || card_number}>{number}</Placeholder>
      <Input
        type="tel"
        autocomplete="cc-number"
        maxlength="19"
        focused={focused || card_number}
        value={card_number}
        onChange={on_number_change}
        onFocus={() => set_focused(true)}
        onBlur={() => set_focused(false)}
      />
    </Container>
  )
}

const Input = styled(InputBase)`
  width: 200px;
`
