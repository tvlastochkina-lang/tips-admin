import {useState} from 'react'
import styled from 'styled-components'

import {Line} from 'components/figures'
import {FilledButton, Input} from 'components/forms'
import {
  Back,
  Modal,
  Header,
  Form as FormBase,
  Text as TextBase,
  Message as MessageBase
} from 'components/auth'
import {useLogin} from 'lib/manager/login'
import {useLang} from 'lib'

export const LogIn = () => {
  const {
    error,
    login
  } = useLogin()
  const {brand} = useLang()
  const {
    title,
    email_placeholder,
    password_placeholder,
    button
  } = useLang(lang => lang.manager.login)

  const on_submit = e => {
    e.preventDefault()
    login({
      email: e.target.email.value,
      password: e.target.password.value
    })
  }

  return (
    <Back>
      <Modal>
        <Header>{brand}</Header>
        <Form onSubmit={on_submit}>
          <Text><Line>{title}</Line></Text>
          <EmailInput name="email" type="text" required placeholder={email_placeholder} />
          <PasswordInput name="password" type="password" required placeholder={password_placeholder} />
          {error ? <Message>{error}</Message> : null}
          <LoginButton type="submit">{button}</LoginButton>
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

const EmailInput = styled(Input)`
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

const Message = styled(MessageBase)`
  margin-top: 12px;
`
