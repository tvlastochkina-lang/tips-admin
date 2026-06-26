import styled from 'styled-components'

export const OutboxButton = styled.div`
  height: 56px;
  line-height: 56px;
  border-radius: 12px;
  border: 1px solid #272728;
  font-size: 18px;
  font-weight: 500;
  text-align: center;
  color: #272728;
  cursor: pointer;

  @media (max-width: 768px) {
    height: 37px;
    line-height: 37px;
    font-size: 14px;
    font-weight: 400;
  }
`
