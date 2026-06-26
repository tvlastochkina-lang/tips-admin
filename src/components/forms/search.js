import {useRef} from 'react'
import styled from 'styled-components'

export const Search = ({className, onSearch}) => {
  const input_ref = useRef()
  
  const on_search = e => {
    if (!input_ref || !input_ref.current) return
    if (e.key === 'Enter') {
      onSearch(input_ref.current.value)
    }
  }

  return (
    <Block className={className}>
      <Icon src="/icons/search.svg" />
      <Input placeholder="Search" onKeyPress={on_search} ref={input_ref} />
    </Block>
  )
}

const Block = styled.div`
  height: 47px;
  width: 273px;
  display: flex;
  justify-content: stretch;
  align-items: center;
  background-color: #ffffff;
  border-radius: 12px;
  border: 1px solid #F1F1F2;

  @media (max-width: 768px) {
    width: auto;
  }
`

const Icon = styled.img`
  margin-left: 16px;
  cursor: pointer;
`

const Input = styled.input`
  margin-left: 9px;
  height: 20px;
  line-height: 20px;
  font-size: 14px;
  font-weight: 500;
  color: #272728;
  border: none;
  padding-right: 16px;
  background-color: transparent;

  &::placeholder {
    color: #9da1aa;
  }
`
