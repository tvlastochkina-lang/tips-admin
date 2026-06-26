import styled from 'styled-components'

import {Line} from 'components/figures'
import {FilledButton, Input} from 'components/forms'
import {
  Back,
  Modal,
  Header,
  Form as FormBase,
  Text as TextBase,
} from 'components/auth'
import {useLang} from 'lib'
import {useSendRestore} from 'lib/employee/send-restore'

export const SendRestore = () => {
  const {
    error,
    send_restore
  } = useSendRestore()

  const {brand} = useLang()
  const {
    phone_error,
    text1,
    text2,
    phone_placeholder,
    button
  } = useLang(lang => lang.employee.send_restore)

  const on_submit = e => {
    e.preventDefault()
    send_restore(e.target.code.value)
  }

  return (
    <Back>
      <Modal>
        <Header>{brand}</Header>
        <Form onSubmit={on_submit}>
          <Text>{text1}&nbsp;<Line>{text2}</Line></Text>
          <PhoneInput name="phone" type="text" required placeholder={phone_placeholder} />
          <ConfirmButton type="submit">{button}</ConfirmButton>
        </Form>
      </Modal>
    </Back>
  )
}

const Form = styled(FormBase)`
  margin: 0 35px 36px 37px;

  @media (max-width: 768px) {
    margin: 0 20px 32px 20px;
  }
`

const Text = styled(TextBase)`
  margin-top: 31px;

  @media (max-width: 768px) {
    margin-top: 32px;
  }
`

const PhoneInput = styled(Input)`
  margin-top: 42px;
  width: 440px;

  @media (max-width: 768px) {
    width: 286px;
  }
`

const ConfirmButton = styled(FilledButton)`
  margin-top: 32px;

  @media (max-width: 768px) {
    margin-top: 28px;
  }
`
