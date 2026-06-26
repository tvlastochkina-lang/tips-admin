import {useState, useEffect} from 'react'
import styled from 'styled-components'

import {
  Back,
  Modal as ModalBase,
  Container,
  Header,
  Title,
  Close
} from 'components/modal'
import {
  FilledButton,
  OutboxButton
} from 'components/forms'

export const Dialog = ({onClose, onCancel, onSuccess, title, text, cancel, success}) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [])

  const on_modal_click = e => {
    e.stopPropagation()
  }

  return (
    <Back onClick={onClose}>
      <Modal onClick={on_modal_click}>
        <Container>
          <Header>
            <Title>{title}</Title>
            <Close src="/icons/close.svg" onClick={onClose} />
          </Header>
          <Text>{text}</Text>
          <Buttons>
            <CancelButton onClick={onCancel}>{cancel}</CancelButton>
            <SuccessButton success onClick={onSuccess}>{success}</SuccessButton>
          </Buttons>
        </Container>
      </Modal>
    </Back>
  )
}

const Modal = styled(ModalBase)`
  width: 528px;

  @media (max-width: 768px) {
    width: auto;
  }
`

const Text = styled.div`
  margin-top: 36px;
  line-hegiht: 24px;
  font-size: 18px;
  font-weight: 400;
  color: #272728;

  @media (max-width: 768px) {
    flex: 1 0;
    line-height: 18px;
    font-size: 16px;
    font-weight: 400;
  } 
`

const Buttons = styled.div`
  margin-top: 79px;
  display: flex;
  gap: 12px;
  justify-content: stretch;
  align-items: center;

  @media (max-width: 768px) {
    margin-top: 0;
    flex-direction: column;
    align-items: stretch;
    justify-content: end;
    width: auto;
    position: absolute;
    bottom: 34px;
    right: 24px;
    left: 24px;
  }
`

const CancelButton = styled(OutboxButton)`
  flex: 1 0;
  border: 1px solid #DCDDE1;

  @media (max-width: 768px) {
    width: auto;
  }
`

const SuccessButton = styled(FilledButton)`
  flex: 1 0;

  @media (max-width: 768px) {
    width: auto;
  }
`
