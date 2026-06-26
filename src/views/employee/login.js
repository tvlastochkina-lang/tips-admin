import {useState} from 'react'
import styled from 'styled-components'

import {Line} from 'components/figures'
import {
  FilledButton,
  Input,
  PhoneInput as PhoneInputBase
} from 'components/forms'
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
import {useLogin} from 'lib/employee/login'

export const LogIn = () => {
  const {
    login,
    error,
    to_signup,
    to_restore
  } = useLogin()
  const {brand} = useLang()
  const {
    title,
    phone_placeholder,
    password_placeholder,
    button,
    info1,
    info2,
    info3,
    info4
  } = useLang(lang => lang.employee.login)
  const [is_phone_error, set_is_phone_error] = useState(false)

  const on_signup = e => {
    e.preventDefault()
    to_signup()
  }

  const on_restore = e => {
    e.preventDefault()
    to_restore()
  }

  const on_submit = async e => {
    e.preventDefault()
    const phone = e.target.phone.value
    const password = e.target.password.value
    let is_error = false
    //if ()
    if (is_error) return
    login({phone, password})
  }

  const on_phone_change = () => {
    set_is_phone_error(false)
  }

  return (
    <Back>
      <Modal>
        <Header>{brand}</Header>
        <Form onSubmit={on_submit}>
          <Text><Line>{title}</Line></Text>
          <PhoneInput
            placeholder={phone_placeholder}
            error={is_phone_error}
            onChange={on_phone_change}
          />
          <PasswordInput
            name="password"
            type="password"
            required
            placeholder={password_placeholder}
          />
          {error ? <Message>{error}</Message> : null}
          <LoginButton type="submit">{button}</LoginButton>
          <Info>{info1}&nbsp;<a href="#" onClick={on_signup}>{info2}</a></Info>
          <Info>{info3}&nbsp;<a href="#" onClick={on_restore}>{info4}</a></Info>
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

const PhoneInput = styled(PhoneInputBase)`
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

const LoginButton = styled(FilledButton)`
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
