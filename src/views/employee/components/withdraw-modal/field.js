import styled from 'styled-components'

export const Container = styled.div`
  width: 464px;
  height: 56px;
  border-radius: 8px;
  border: 1px solid #DCDDE1;
  display: flex;
  justify-content: stretch;
  align-items: center;
`

export const Currency = styled.div`
  margin-left: 16px;
  height: 20px;
  line-height: 20px;
  font-size: 20px;
  font-weight: 400;
  color: #AAABAE;
`

export const Input = styled.input`
  flex: 1 0;
  margin-left: 4px;
  height: 20px;
  line-height: 20px;
  font-size: 20px;
  font-weight: 400;
  width: 200px;
  color: #1D1D1E;
  border: none;

  &::placeholder {
    color: #272728;
  }
`

export const Icon = styled.div`
  width: 35px;
  height: 35px;
  border-radius: 8px;
  background: #F6F6F7;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-left: 12px;
`

export const Text = styled.div`
  flex: 1 0;
  margin-left: 16px;
  height: 20px;
  line-height: 20px;
  font-size: 16px;
  font-weight: 400;
  color: #1D1D1E;
`

export const ChangeButton = styled.div`
  margin-left: 16px;
  margin-right: 12px;
  height: 14px;
  line-height: 14px;
  font-size: 14px;
  font-weight: 400;
  color: #FD693A;
  cursor: pointer;
`
