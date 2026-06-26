import {useState, useEffect} from 'react'
import styled from 'styled-components'

import {useLang} from 'lib'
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

export const Method = ({onClose, onCreate}) => {
  const {
    title,
    save
  } = useLang(lang => lang.employee.method_modal)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [])

  const on_modal_click = e => {
    e.stopPropagation()
  }

  const on_save = () => {
    onClose()
  }

  return (
    <Back onClick={onClose} second>
      <Modal onClick={on_modal_click} second>
        <Container>
          <Header>
            <Title>{title}</Title>
            <Close src="/icons/close.svg" onClick={onClose} />
          </Header>
          <Selector onCreate={onCreate} />
          <Button success onClick={on_save}>{save}</Button>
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

const Selector = styled(SelectorBase)`
  margin-top: 40px;
`

const Button = styled(FilledButton)`
  margin-top: 32px;

  @media (max-width: 768px) {
    margin-top: 86px;
    width: auto;
  }
`
