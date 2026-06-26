import styled from 'styled-components'

export const Base = styled.div`
  width: 100vw;
  height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  z-index: 10;
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
  align-itmes: stretch;
  justify-content: stretch;
`

export const Container = styled.div`
  flex: 1 0;
  margin: 20px 21px 29px 24px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: stretch;
`

export const Header = styled.div`
  height: 31px;
  display: flex;
  justify-content: stretch;
  align-items: center;
`

export const Brand = styled.div`
  flex: 1 0;
  font-size: 26px;
  font-weight: 400;
  color: #272728;

  & > span {
    color: #FD693A;
  }
`

export const Close = styled.img`
  width: 24px;
  height: 24px;
  object-fit: contain;
`

export const Items = styled.div`
  margin-top: 42px;
  flex: 1 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: stretch;
`

export const Footer = styled.div`
  margin-bottom: 24px;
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
