import styled from 'styled-components'

export const Container = styled.div`
  height: 60px;
  display: grid;
  background: #ffffff;
  border-radius: 8px;
  border: 1px solid #DCDDE1;
  grid-template-columns: 16px 1fr 8px;
  grid-template-rows: 10px 14px 4px 20px 1fr;
`

export const Placeholder = styled.div(
  props => props.focused
  ? `
    grid-column: 2;
    grid-row: 2;
    height: 14px;
    line-height: 14px;
    color: #AAABAE;
    font-size: 12px;
    font-weight: 400;
  ` : `
    grid-column: 2;
    grid-row: 1 / 6;
    margin-top: 20px;
    height: 20px;
    line-height: 20px;
    color: #aaabae;
    font-size: 16px;
    font-weight: 400;
  `
) 

const input_grid = props => props.focused ? `
  grid-column: 2;
  grid-row: 4;
` : `
  grid-column: 2;
  grid-row: 1 / 6;
  margin-top: 20px;
`

export const Input = styled.input`
  ${input_grid}
  height: 20px;
  line-height: 20px;
  justify-self: stretch;
  font-size: 16px;
  font-weight: 400;
  color: #1d1d1e;
  border: none;
  background-color: transparent;
`
