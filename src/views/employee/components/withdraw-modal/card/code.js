import {useState} from 'react'
import styled from 'styled-components'

import {useLang} from 'lib'
import {
  Container,
  Placeholder,
  Input as InputBase
} from './base'

export const CardCode = ({className}) => {
  const {cvc} = useLang(lang => lang.employee.create_modal.card)
  const [focused, set_focused] = useState(false)
  const [card_code, set_card_code] = useState()

  const on_code_change = e => {
    const {value} = e.target
    let digits = value
      .replace(/\D/g,'')
    if (digits && digits.length > 3)
      digits = digits.slice(0, 3)
    set_card_code(digits)
  }

  return (
    <Container className={className} focused={focused}>
      <Placeholder focused={focused || card_code}>{cvc}</Placeholder>
      <Input
        type="number"
        maxlength="3"
        focused={focused || card_code}
        value={card_code}
        onChange={on_code_change}
        onFocus={() => set_focused(true)}
        onBlur={() => set_focused(false)}
      />
    </Container>
  )
}

const Input = styled(InputBase)`
  width: 100px;
`
