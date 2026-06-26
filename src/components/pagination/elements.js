import styled from 'styled-components'

export const Container = styled.div`
  display: flex;
  align-items: center;
`

export const Arrow = styled.div`
  width: 20px;
  height: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
`

export const Pages = styled.div`
  margin-left: 20px;
  margin-right: 20px;
  display: flex;
  gap: 12px;
  align-items: center;

  @media (max-width: 768px) {
    margin-left: 12px;
    margin-right: 12px;
    gap: 8px;
  }
`

const active_page = `
  background-color: #272728;
  color: #ffffff;
`

const inactive_page = `
  background-color: transparent;
  color: #000000;
`

export const Page = styled.div`
  height: 20px;
  line-height: 20px;
  padding-left: 8px;
  padding-right: 8px;
  border-radius: 3px;
  ${props => props.active ? active_page : inactive_page}
  font-size: 14px;
  font-weight: 400;
  cursor: pointer;
`
