import styled from 'styled-components'

export const Container = styled.div`
  height: 76px;
  display: flex;
  justify-content: stretch;
  align-items: center;
  background-color: #ffffff;

  @media (max-width: 768px) {
    height: 64px;
  }
`

export const Title = styled.div`
  margin-left: 41px;
  flex: 1 0;
  height: 35px;
  line-height: 35px;
  font-size: 24px;
  font-weight: 500;
  color: #272728;

  @media (max-width: 768px) {
    height: 26px;
    line-height: 26px;
    text-align: right;
    font-size: 22px;
    font-weight: 400;
    margin-left: 0;
    margin-right: 24px;
  }
`

export const MenuIcon = styled.img`
  display: none;

  @media (max-width: 768px) {
    display: block;
    width: 32px;
    margin-left: 24px;
    height: 32px;
    object-fit: contain;
    object-position: center;
    cursor: pointer;
  }
`
