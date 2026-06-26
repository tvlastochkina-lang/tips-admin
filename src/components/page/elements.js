import styled from 'styled-components'

export const Root = styled.div`
  width: 100vw;
  min-height: 100vh;
  background: #f6f6f7;
  display: flex;
  justify-content: stretch;
`

export const Content = styled.div`
  margin-left: 264px;
  flex: 1 0;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: stretch;

  @media (max-width: 768px) {
    margin-left: 0;
  }
`

export const Container = styled.div`
  margin-left: 40px;
  margin-right: 40px;
  flex: 1 0;
  display: flex;
  flex-direction: column;
  align-items: stretch;

  @media (max-width: 768px) {
    margin-left: 20px;
    margin-right: 24px;
  }
`
