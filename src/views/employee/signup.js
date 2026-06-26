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
import {useSignup} from 'lib/employee/signup'
import {useLang} from 'lib'

export const SignUp = () => {
  const {
    signup,
    error
  } = useSignup()
  const {brand} = useLang()
  const {
    title,
    name_placeholder,
    phone_placeholder,
    password_placeholder,
    repeat_placeholder,
    button,
    info1,
    info2,
    info3,
    info4
  } = useLang(lang => lang.employee.signup)

  const on_submit = async e => {
    e.preventDefault()
    signup({
      name: e.target.name.value,
      phone: e.target.phone.value,
      password: e.target.password.value,
      confirm_password: e.target.confirm_password.value
    })
  }

  return (
    <Back>
      <Modal>
        <Header>{brand}</Header>
        <Form onSubmit={on_submit}>
          <Text><Line>{title}</Line></Text>
          <NameInput name="name" type="text" required placeholder={name_placeholder} />
          <PhoneInput name="phone" type="text" required placeholder={phone_placeholder} />
          <PasswordInput name="password" type="password" required placeholder={password_placeholder} />
          <RepeatInput name="confirm_password" type="password" required placeholder={repeat_placeholder} />
          {error ? <Message>{error}</Message> : null}
          <SignUpButton type="submit">{button}</SignUpButton>
          <Info>{info1}&nbsp;<a href="#">{info2}</a>&nbsp;{info3}&nbsp;<a href="#">{info4}</a></Info>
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

const NameInput = styled(Input)`
  margin-top: 42px;
  width: 440px;

  @media (max-width: 768px) {
    width: 286px;
    margin-top: 36px;
  }
`

const PhoneInput = styled(Input)`
  margin-top: 12px;
  width: 440px;

  @media (max-width: 768px) {
    width: 286px;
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

const SignUpButton = styled(FilledButton)`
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
