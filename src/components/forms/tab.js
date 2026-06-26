import styled from 'styled-components'

export const Container = styled.div`
  display: flex;
  justify-content: stretch;
  border-radius: 14px;
  border: 1px solid #fcfcfc;
  background: #ffffff;
`

export const Item = styled.div`
  flex: 1 0;
  height: 62px;
  line-height: 62px;
  border-bottom: 2px solid ${props => props.active ? '#f86e43' : '#ffffff'};
  text-align: center;
  font-size: 18px;
  font-weight: 500;
  color: #272728;
  cursor: pointer;

  &:first-child {
    margin-left: 27px;
  }

  &:last-child {
    margin-right: 27px;
  }
`
