import {useEffect} from 'react'
import styled from 'styled-components'

import {useLang} from 'lib'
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
import {CardEditor as EditorBase} from './editor'

export const Create = ({onClose, onCreate}) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [])

  const {
    title,
    back,
    add
  } = useLang(lang => lang.employee.create_modal)

  const on_modal_click = e => {
    e.stopPropagation()
  }

  return (
    <Back onClick={onClose} second>
      <Modal onClick={on_modal_click} second>
        <Container>
          <Header>
            <Title>{title}</Title>
            <Close src="/icons/close.svg" onClick={onClose} />
          </Header>
          <CardEditor />
          <Buttons>
            <BackButton onClick={onClose}>{back}</BackButton>
            <AddButton success onClick={onCreate}>{add}</AddButton>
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

const CardEditor = styled(EditorBase)`
  margin-top: 69px;

  @media (max-width: 768px) {
    margin-top: 28px;
  }
`

const Buttons = styled.div`
  margin-top: 79px;
  display: flex;
  gap: 12px;
  justify-content: stretch;
  align-items: center;

  @media (max-width: 768px) {
    margin-top: 117px;
  }
`

const BackButton = styled(OutboxButton)`
  flex: 1 0;
  border: 1px solid #DCDDE1;

  @media (max-width: 768px) {
    display: none;
  }
`

const AddButton = styled(FilledButton)`
  flex: 1 0;
`
