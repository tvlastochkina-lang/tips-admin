import styled from 'styled-components'

export const Back = styled.div`
  width: 100vw;
  height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  background-color: #f8f8fa;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

export const Modal = styled.div`
  border-radius: 20px;
  background: #ffffff;
  width: 512px;
  display: flex;
  flex-direction: column;
  align-items: stretch;

  @media (max-width: 768px) {
    width: 326px;
    border-radius: 16px 16px 0px 0px;
  }
`

export const Header = styled.div`
  height: 85px;
  width: 512px;
  border-radius: 20px 20px 0px 0px;
  background-image: url("/images/header.png");
  line-height: 85px;
  text-align: center;
  color: #ffffff;
  font-size: 28px;
  font-weight: 700;

  @media (max-width: 768px) {
    height: 64px;
    width: 326px;
    border-radius: 16px 16px 0px 0px;
    background-image: url("/images/header_mob.png");
    line-height: 64px;
    font-size: 24px;
  }
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  align-items: stretch;
`

export const Text = styled.div`
  height: 26px;
  line-height: 26px;
  text-align: center;
  color: #1d1d1e;
  font-size: 24px;
  font-weight: 500;

  @media (max-width: 768px) {
    height: 24px;
    line-height: 24px;
    font-size: 22px;
  }
`

export const Info = styled.div`
  height: 16px;
  line-height: 16px;
  font-size: 14px;
  font-weight: 400;
  color: #272728;

  @media (max-width: 768px) {
    height: auto;
    line-height: 20px;
  }

  & > a {
    height: 16px;
    line-height: 16px;
    font-size: 14px;
    font-weight: 400;
    color: #F86E43;
    text-decoration: none;

    @media (max-width: 768px) {
      height: auto;
      line-height: 20px;
    }
  }
`

export const Divider = styled.div`
  height: 1px;
  background: #dcdde1;
`

export const Message = styled.div`
  height: 16px;
  line-height: 16px;
  font-size: 14px;
  font-weight: 400;
  color: #fd693a;
`
