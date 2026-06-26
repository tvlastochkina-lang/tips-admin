import {useState} from 'react'
import styled from 'styled-components'

import {useLang} from 'lib'
import {WithdrawModal} from './withdraw-modal'

export const BalancePanel = ({balance}) => {
  const [is_withdraw, set_is_withdraw] = useState(false)
  const {currency} = useLang()
  const {
    title,
    text
  } = useLang(lang => lang.employee.balance_panel)

  const on_open_withdraw = () => {
    set_is_withdraw(true)
  }

  const on_close_withdraw = () => {
    set_is_withdraw(false)
  }

  return (
    <Panel>
      <Info>
        <Title>{title}</Title>
        <Value>{currency} {balance}</Value>
      </Info>
      <Transaction onClick={on_open_withdraw}>
        <Picture src="/icons/transaction.svg" />
        <Text>{text}</Text>
      </Transaction>
      {is_withdraw ? (
        <WithdrawModal onClose={on_close_withdraw} />
      ) : null}
    </Panel>
  )
}

const Panel = styled.div`
  margin-top: 44px;
  width: 100%;
  height: 168px;
  display: flex;
  justify-content: stretch;
  border-radius: 14px;
  background-color: #FD693A;
  background-image: url(/images/bubbles.png);
  background-repeat: no-repeat;
  background-position: 75% 0%;

  @media (max-width: 768px) {
    margin-top: 28px;
    height: 207px;
    flex-direction: column;
    justify-content: start;
    align-items: stretch;
    border-radius: 12px;
    background-image: none;
  }
`

const Info = styled.div`
  margin-top: 42px;
  margin-left: 43px;
  flex: 1 0;
  display: flex;
  flex-direction: column;

  @media (max-width: 768px) {
    margin-top: 20px;
    margin-left: 28px;
  }
`

const Title = styled.div`
  height: 29px;
  line-height: 29px;
  color: #ffffff;
  font-size: 20px;
  font-weight: 500;

  @media (max-width: 768px) {
    font-weight: 400;
  }
`

const Value = styled.div`
  margin-top: 4px;
  height: 52px;
  line-height: 52px;
  color: #ffffff;
  font-size: 36px;
  font-weight: 500;

  @media (max-width: 768px) {
    margin-top: 0;
    font-weight: 400;
  }
`

const Transaction = styled.div`
  width: 169px;
  height: 144px;
  margin-top: 12px;
  margin-right: 12px;
  border-radius: 12px;
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;

  @media (max-width: 768px) {
    margin: 12px 28px 20px;
    width: auto;
    height: 74px;
  }
`

const Picture = styled.img`
  width: 40xp;
  height: 40px;
  object-fit: contain;
  margin-top: 42px;

  @media (max-width: 768px) {
    width: 34xp;
    height: 26px;
    object-fit: contain;
    margin-top: 12px;
  }
`

const Text = styled.div`
  margin-top: 7px;
  height: 23px;
  line-height: 23px;
  color: #272728;
  font-size: 16px;
  font-weight: 500;

  @media (max-width: 768px) {
    margin-top: 2px;
    font-weight: 400;
  }
`
