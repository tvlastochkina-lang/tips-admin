import styled from 'styled-components'

export const Tabs = styled.div`
  height: 62px;
  display: flex;
  justify-content: stretch;
  border-radius: 14px;
  border: 1px solid #FCFCFC;
  background: #ffffff;
`

export const Tab = styled.div`
  flex: 1 0;
  ${props => props.active ? 'border-bottom: 2px solid #F86E43;' : ''}
  height: 62px;
  line-height: 62px;
  text-align: center;
  font-size: 18px;
  font-weight: 400;
  color: #272728;
  cursor: pointer;
  background: #ffffff;

  &:first-child {
    margin-left: 27px;
  }

  &:last-child {
    margin-right: 27px;
  }

  @media (max-width: 768px) {
    &:first-child {
      margin-left: 12px;
    }

    &:last-child {
      margin-right: 12px;
    }
  }
`
