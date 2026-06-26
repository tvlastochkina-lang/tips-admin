import {useState} from 'react'
import styled from 'styled-components'

export const Field = (props) => {
  const [focused, set_focused] = useState(false)
  const {
    className,
    placeholder,
    value,
    onChange,
    type,
    required,
    error
  } = props

  return (
    <Container className={className} focused={focused} error={error}>
      {focused || value ? <Placeholder>{placeholder}</Placeholder> : null}
      <Input
        focused={focused || value}
        value={value}
        type={type || 'text'}
        onChange={onChange}
        onFocus={() => set_focused(true)}
        onBlur={() => set_focused(false)}
        placeholder={focused ? '' : placeholder}
        required={required}
      />
    </Container>
  )
}

const get_border = props => {
  if (props.error) return '#fd693a'
  return props.focused ? '#272728' : '#dcdde1'
}

const Container = styled.div`
  height: 60px;
  background: #ffffff;
  border-radius: 8px;
  border: 1px solid ${get_border};
  display: flex;
  flex-direction: column;
  align-items: stretch;
`

const Placeholder = styled.div`
  margin: 8px 0 0 16px;
  height: 14px;
  line-height: 14px;
  color: #a3a4a9;
  font-size: 13px;
  font-weight: 400;
`

const Input = styled.input`
  margin-top: ${props => props.focused ? '4px' : '20px'};
  margin-left: 16px;
  margin-right: 16px;
  height: 20px;
  line-height: 20px;
  justify-self: stretch;
  font-size: 16px;
  font-weight: 400;
  color: #1d1d1e;
  border: none;
  background-color: transparent;

  &::placeholder {
    color: #a3a4a9;
  }
`
