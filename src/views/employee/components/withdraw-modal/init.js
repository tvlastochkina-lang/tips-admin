import {useState, useEffect} from 'react'
import styled from 'styled-components'

import {useLang} from 'lib'
import {
  Label,
  Description as DescriptionBase
} from './elements'
import {AmountField as AmountFieldBase} from './amount-field'
import {CardField as CardFieldBase} from './card-field'
import {Selector as SelectorBase} from './selector'
import {
  Back,
  Modal as ModalBase,
  Container,
  Header,
  Title,
  Close
} from 'components/modal'
import {
  FilledButton
} from 'components/forms'

export const InitWithdraw = ({onClose, onMethod, isHide, isCreated}) => {
  const {
    title,
    amount,
    method,
    change,
    transaction
  } = useLang(lang => lang.employee.withdraw_modal)
  const {currency} = useLang()

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [])

  const on_modal_click = e => {
    e.stopPropagation()
  }

  const on_transaction = () => {
    onClose()
  }

  return (
    <Back onClick={onClose} hide={isHide}>
      <Modal onClick={on_modal_click}>
        <Container>
          <Header>
            <Title>{title}</Title>
            <Close src="/icons/close.svg" onClick={onClose} />
          </Header>
          <Description>{amount.label} {currency} 56.50</Description>
          <AmountLabel>{amount.field}</AmountLabel>
          <AmountField />
          <MethodLabel>{method}</MethodLabel>
          {isCreated ? (
            <Selector onCreate={() => {}} />
          ) : (
            <CardField onChange={onMethod} />
          )}
          <Button success onClick={on_transaction}>{transaction}</Button>
        </Container>
      </Modal>
    </Back>
  )
}

const Modal = styled(ModalBase)`
  width: 532px;

  @media (max-width: 768px) {
    width: auto;
  }
`

const Description = styled(DescriptionBase)`
  margin-top: 4px;

  @media (max-width: 768px) {
    margin-top: 10px;
  }
`

const AmountLabel = styled(Label)`
  margin-top: 24px;

  @media (max-width: 768px) {
    margin-top: 36px;
  }
`

const MethodLabel = styled(Label)`
  margin-top: 20px;
`

const AmountField = styled(AmountFieldBase)`
  margin-top: 10px;

  @media (max-width: 768px) {
    width: auto;
  }
`

const CardField = styled(CardFieldBase)`
  margin-top: 12px;

  @media (max-width: 768px) {
    width: auto;
  }
`

const Selector = styled(SelectorBase)`
  margin-top: 16px;
`

const Button = styled(FilledButton)`
  margin-top: 32px;

  @media (max-width: 768px) {
    width: auto;
    position: absolute;
    bottom: 34px;
    right: 24px;
    left: 24px;
  }
`
