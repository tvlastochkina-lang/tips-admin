import styled from 'styled-components'

import {useLang} from 'lib'

import {
  Container,
  Icon,
  Text,
  ChangeButton
} from './field'

export const CardField = ({className, onChange}) => {
  const {
    change
  } = useLang(lang => lang.employee.withdraw_modal)

  return (
    <Container className={className}>
      <Icon><img src="/icons/mastercard.svg" /></Icon>
      <Text>MasterCard ••4644</Text>
      <ChangeButton onClick={onChange}>{change}</ChangeButton>
    </Container>
  )
}
