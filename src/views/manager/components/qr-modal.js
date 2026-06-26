import {useState, useEffect} from 'react'
import styled from 'styled-components'

import {useLang} from 'lib'
import {
  Back,
  Modal as ModalBase,
  Container as ContainerBase,
  Header,
  Title,
  Close
} from 'components/modal'
import {Tabs as TabsBase, Tab} from 'components/tab'
import {FilledButton} from 'components/forms'

export const QRModal = ({onClose}) => {
  const [current, set_current] = useState(1)
  const {
    tab1,
    tab2,
    tab3,
    download
  } = useLang(lang => lang.manager.qr_code)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [])

  const on_modal_click = e => {
    e.stopPropagation()
  }

  const on_download = () => {
    onClose()
  }

  const to_tab = tab => () => set_current(tab)

  return (
    <Back onClick={onClose}>
      <Modal onClick={on_modal_click}>
        <Container>
          <Header>
            <Title>&nbsp;</Title>
            <Close src="/icons/close.svg" onClick={onClose} />
          </Header>
          <Tabs>
            <Tab onClick={to_tab(1)} active={current === 1}>{tab1}</Tab>
            <Tab onClick={to_tab(2)} active={current === 2}>{tab2}</Tab>
            <Tab onClick={to_tab(3)} active={current === 3}>{tab3}</Tab>
          </Tabs>
          <Main>
            <Panel><QrCode src="/images/qr_code.svg" /></Panel>
            <Copy>
              <Link>{data.link}</Link>
              <Icon src="/icons/copy2.svg" />
            </Copy>
            <Button success onClick={on_download}>{download}</Button>
          </Main>
        </Container>
      </Modal>
    </Back>

  )
}

const Modal = styled(ModalBase)`
  width: 1067px;
  background-color: #F6F6F7;

  @media (max-width: 768px) {
    width: auto;
  }
`

const Container = styled(ContainerBase)`
  margin: 20px;

  @media (max-width: 768px) {
    margin: 20px;
  }
`

const Tabs = styled(TabsBase)`
  margin: 0 46px;
  
  @media (max-width: 768px) {
    margin: 34px 0 0 0;
  }
`

const Main = styled.div`
  margin-top: 41px;
  display: grid;
  grid-template-columns: 1fr 340px 1fr;
  row-gap: 20px;

  @media (max-width: 768px) {
    margin-top: 30px;
    grid-template-columns: 1fr 326px 1fr;
  }
`

const Panel = styled.div`
  grid-column: 2;
  grid-row: 1;
  width: 340px;
  height: 340px;
  border-radius: 14px;
  border: 1px solid #F1F1F2;
  background: #FFFFFF;
  display: flex;
  justify-content: center;
  align-items: center;

  @media (max-width: 768px) {
    width: 326px;
    height: 326px;
  }
`

const QrCode = styled.img`
  width: 190px;
  height: 190px;
  object-fit: contain;
`

const Copy = styled.div`
  width: 340px;
  grid-column: 2;
  grid-row: 2;
  display: flex;
  justify-content: stretch;
  align-items: center;
  border-radius: 12px;
  border: 1px solid #FCFCFC;
  background: #FFFFFF;

  @media (max-width: 768px) {
    width: 326px
  }
`

const Link = styled.div`
  flex: 1 0 230px;
  max-width: 230px;
  margin: 18px 36px 18px 18px;
  color: #000;
  font-size: 16px;
  font-weight: 400;
  word-wrap: break-word;
`

const Icon = styled.img`
  margin-right: 16px;
  width: 24px;
  height: 24px;
  object-fit: contain;
  cursor: pointer;
`

const Button = styled(FilledButton)`
  grid-column: 2;
  grid-row: 3;
  width: 340px;

  @media (max-width: 768px) {
    width: 326px
  }
`

const data = {
  link: 'https://pay.fortip.com/p/a92fd11cu'
}
