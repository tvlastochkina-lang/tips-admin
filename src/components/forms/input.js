import styled from 'styled-components'

const get_border = props => {
  if (props.error) return '#fd693a'
  else return '#d6d5dd'
}

export const Input = styled.input`
  height: 60px;
  line-height: 60px;
  font-size: 16px;
  font-weight: 400;
  padding: 0 20px;
  color: #292B2E;
  border-radius: 12px;
  border: 1px solid ${get_border};

  &::placeholder {
    color: #272728;
  }
`
