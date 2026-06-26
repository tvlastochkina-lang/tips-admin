import styled from 'styled-components'

export const Base = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: 264px;
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
  align-itmes: stretch;

  @media (max-width: 768px) {
    display: none;
  }
`

export const Container = styled.div`
  margin-left: 24px;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: stretch;
  align-items: stretch;
`

export const Brand = styled.div`
  margin-top: 20px;
  font-size: 26px;
  font-weight: 700;
  color: #272728;

  & > span {
    color: #FD693A;
  }
`

export const Items = styled.div`
  margin-top: 43px;
  flex: 1 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: stretch;
`

export const Footer = styled.div`
  margin-bottom: 28px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: stretch;
`

export const Item = styled.div`
  height: 42px;
  display: flex;
  justify-content: stretch;
  align-items: center;
  cursor: pointer;
`

export const Text = styled.div`
  margin-left: 12px;
  height: 26px;
  line-height: 26px;
  font-size: 18px;
  font-weight: 500;
  color: ${props => props.active ? '#fd693a' : '#272728'};
`
