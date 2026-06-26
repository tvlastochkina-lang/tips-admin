import styled from 'styled-components'

import {Line} from 'components/figures'
import {FilledButton, Input} from 'components/forms'
import {
  Back,
  Modal,
  Header,
  Form as FormBase,
  Text as TextBase,
  Info as InfoBase,
  Message as MessageBase
} from 'components/auth'
import {useLang} from 'lib'
import {useCode} from 'lib/employee/code'

const get_timer = counter => {
  const seconds = counter % 60
  const sec_str = seconds > 9 ? seconds.toString() : `0${seconds}`
  return `${Math.floor(counter / 60)}:${sec_str}`
}

export const Restore = () => {
  const {
    error,
    counter,
    confirm_code,
    send_code
  } = useCode()

  const {brand} = useLang()
  const {
    text1,
    text2,
    text3,
    code_placeholder,
    password_placeholder,
    repeat_placeholder,
    info1,
    info2,
    info3,
    button
  } = useLang(lang => lang.employee.code)

  const on_submit = e => {
    e.preventDefault()
    confirm_code(e.target.code.value)
  }

  const on_time = e => {
    e.preventDefault()
  }

  const on_send = e => {
    e.preventDefault()
    send_code()
  }

  return (
    <Back>
      <Modal>
        <Header>{brand}</Header>
        <Form onSubmit={on_submit}>
          <Text>{text1}&nbsp;<Line>{text2}</Line>&nbsp;{text3}</Text>
          <CodeInput name="code" type="text" required placeholder={code_placeholder} />
          {error ? <Message>{error}</Message> : null}
          {counter > 0 ? (
            <Info>{info1}&nbsp;<a href="#" onClick={on_time}>{get_timer(counter)}</a></Info>
          ) : (
            <Info><a href="#" onClick={on_send}>{info2}</a>&nbsp;{info3}</Info>
          )}
          <PasswordInput name="password" type="password" required placeholder={password_placeholder} />
          <RepeatInput name="confirm_password" type="password" required placeholder={repeat_placeholder} />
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

const CodeInput = styled(Input)`
  margin-top: 42px;
  width: 440px;

  @media (max-width: 768px) {
    width: 286px;
    margin-top: 36px;
  }
`

const PasswordInput = styled(Input)`
  margin-top: 12px;
  width: 440px;

  @media (max-width: 768px) {
    width: 286px;
  }
`

const RepeatInput = styled(Input)`
  margin-top: 12px;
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

const Info = styled(InfoBase)`
  margin-top: 16px;
`

const Message = styled(MessageBase)`
  margin-top: 12px;
`
