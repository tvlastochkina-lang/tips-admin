import styled from 'styled-components'

import {useLang} from 'lib'
import {
  Items,
  Item,
  Container,
  Row,
  Header,
  Fields,
  Field,
  Value,
  TextBlock as TextBlockBase,
  Text,
  Empty as EmptyBase
} from 'components/transactions'
import {Stars} from 'components/stars'

export const TransactionsList = ({className, transactions}) => {
  const {
    head1,
    head2,
    head3,
    head4,
    head5,
    head6,
    empty
  } = useLang(lang => lang.employee.main)
  const {currency} = useLang()

  if (!transactions || transactions.length === 0)
    return <Empty>{empty}</Empty>

  return (
    <Items className={className}>
      {transactions.map(transaction => (
        <Item>
          <Container>
            <Header>
              <Title>{transaction.date}</Title>
              <Amount>{currency} {transaction.sum}</Amount>
            </Header>
            <Fields>
              <Row>
                <Field>{head5}</Field>
                <Value>{transaction.id}</Value>
              </Row>
              {/*
              <Row>
                <Field>{head6}</Field>
                <Value>{transaction.name}</Value>
              </Row>
              */}
              <Row>
                <Field>{head3}</Field>
                <Value><Stars position={transaction.rating} /></Value>
              </Row>
            </Fields>
            {transaction.review ? (
              <TextBlock>
                <Text>{transaction.feedback}</Text>
              </TextBlock>
            ) : null}
          </Container>
        </Item>
      ))}
    </Items>
  )
}

const Title = styled(Field)`
  color: #272728;
`

const Amount = styled(Value)`
  font-size: 18px;
`

const TextBlock = styled(TextBlockBase)`
  margin-top: 20px;
`

const Empty = styled(EmptyBase)`
  margin-top: 28px;
`
