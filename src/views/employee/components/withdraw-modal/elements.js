import styled from 'styled-components'

export const Label = styled.div`
  height: 14px;
  line-height: 14px;
  font-size: 14px;
  font-weight: 400;
  color: #1D1D1E;
`

export const Description = styled.div`
  height: 23px;
  line-height: 23px;
  font-size: 16px;
  font-weight: 400;
  color: #272728;
`

export const Filler = styled.div`
  display: none;

  @media (max-width: 768px) {
    display: block;
    flex: 1 0;
  }
`
