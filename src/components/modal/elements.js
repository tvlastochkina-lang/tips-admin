import styled from 'styled-components'

const second_back = props => props.second ? `
  @media (max-width: 768px) {
    flex-direction: column;
    justify-content: end;
    align-items: stretch;
  }
` : null

const hide_back = props => props.hide ? `
  display: none;

  @media (max-width: 768px) {
    display: flex;
  }
` : null

export const Back = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  justify-content: safe center;
  align-items: safe center;
  background: rgba(39, 39, 40, 0.2);
  overflow-y: scroll;

  ${hide_back}

  ${second_back}
`

const second_modal = props => props.second ? `
  border-radius: 20px 20px 0px 0px;
  border: 1px solid #F1F1F2;
` : `
  position: relative;
  flex: 1 0;
  min-height: 100vh;
  border-radius: 0;
  border: none;
`

export const Modal = styled.div`
  margin-top: 32px;
  margin-bottom: 32px;
  border-radius: 14px;
  border: 1px solid #f1f1f2;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: stretch;

  @media (max-width: 768px) {
    margin-top: 0;
    margin-bottom: 0;
    ${second_modal}
  }
`

export const Container = styled.div`
  margin: 40px 34px;
  display: flex;
  flex-direction: column;
  align-items: stretch;

  @media (max-width: 768px) {
    margin: 21px 24px 134px 24px;
    justify-content: stretch;
  }
`

export const Header = styled.div`
  display: flex;
  justify-content: stretch;
`

export const Title = styled.div`
  flex: 1 0;
  margin-right: 24px;
  height: 34px;
  line-hegiht: 34px;
  color: #272728;
  font-size: 24px;
  font-weight: 500;

  @media (max-width: 768px) {
    height: auto;
    line-height: 26px;
    font-size: 22px;
    font-weight: 400;
  }
`

export const Close = styled.img`
  width: 24px;
  height: 24px;
  object-fit: contain;
  cursor: pointer;
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 16px;
`
