import {useState} from 'react'
import styled from 'styled-components'

export const Password = (props) => {
  const [focused, set_focused] = useState(false)
  const [visible, set_visible] = useState(false)
  const {
    className,
    placeholder,
    value,
    onChange
  } = props

  const toggle_visible = () => set_visible(vis => !vis)

  return (
    <Container className={className} focused={focused}>
      {focused || value ? <Placeholder>{placeholder}</Placeholder> : null}
      <Input
        focused={focused || value}
        value={value}
        type={visible ? 'text' : 'password'}
        onChange={onChange}
        onFocus={() => set_focused(true)}
        onBlur={() => set_focused(false)}
        placeholder={focused ? '' : placeholder}
      />
      <Icon src={`/icons/${visible ? 'eye_close.svg' : 'eye_open.svg'}`} onClick={toggle_visible} />
    </Container>
  )
}

const Container = styled.div`
  position: relative;
  height: 60px;
  background: #ffffff;
  border-radius: 8px;
  border: 1px solid ${props => props.focused ? '#272728' : '#dcdde1'};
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

const Icon = styled.img`
  width: 24px;
  height: 24px;
  object-fit: contain;
  position: absolute;
  top: 18px;
  right: 16px;
  cursor: pointer;
`
