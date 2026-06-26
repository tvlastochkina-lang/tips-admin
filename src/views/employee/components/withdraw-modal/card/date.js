import {useState} from 'react'
import styled from 'styled-components'

import {useLang} from 'lib'
import {
  Container,
  Placeholder,
  Input as InputBase
} from './base'

export const CardDate = ({className}) => {
  const {month} = useLang(lang => lang.employee.create_modal.card)
  const [focused, set_focused] = useState(false)
  const [card_date, set_card_date] = useState()

  const on_date_change = e => {
    const {value} = e.target
    if (value && value.length > 0) {
      const first = parseInt(value[0])
      if (first > 1) return
      else {
        if (first === 1 && value.length > 1) {
          const second = parseInt(value[1])
          if (second > 2) return
        }
      }
    }
    const digits = value
      .replace(/\D/g,'')
    if (digits && digits.length > 4)
      digits.splice(4)
    const parts = digits
      .match(/.{1,2}/g)
    let valid = ''
    if (parts && parts.length === 1) valid = parts[0]
    else if (parts && parts.length > 1) valid = parts.join('/')
    set_card_date(valid)
  }

  return (
    <Container className={className} focused={focused}>
      <Placeholder focused={focused || card_date}>{month}</Placeholder>
      <Input
        type="tel"
        inputmode="numeric"
        pattern="^\d{2}\/?\d{0,2}$"
        maxlength="5"
        focused={focused || card_date}
        value={card_date}
        onChange={on_date_change}
        onFocus={() => set_focused(true)}
        onBlur={() => set_focused(false)}
      />
    </Container>
  )
}

const Input = styled(InputBase)`
  width: 100px;
`
