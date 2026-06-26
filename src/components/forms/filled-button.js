import styled from 'styled-components'

export const FilledButton = styled.button`
  height: 56px;
  line-height: 56px;
  border-radius: 12px;
  border: none;
  background-color: ${props => props.success ? '#f86e43' : '#1d1d1e'};
  font-size: 18px;
  font-weight: 500;
  text-align: center;
  color: #ffffff;

  @media (max-width: 768px) {
    width: 286px;
  }
`
