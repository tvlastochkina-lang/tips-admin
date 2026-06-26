import styled from 'styled-components'

import {
  Table,
  Head,
  HeadRow,
  HeadCell,
  Body,
  Row,
  Cell,
  Link as LinkBase,
  Status,
  ActionImg,
  Action,
  ActionText as ActionTextBase,
  Empty as EmptyBase
} from 'components/table'
import {Stars} from 'components/stars'
import {useLang} from 'lib'

export const TransactionsTable = ({className, transactions}) => {
  const {
    head1,
    head2,
    head3,
    head4,
    head5,
    head6,
    empty
  } = useLang(lang => lang.manager.statistic.transactions)
  const {currency} = useLang()

  if (!transactions || transactions.length === 0)
    return <Empty>{empty}</Empty>

  return (
    <Table cellspacing="0" cellpadding="0" className={className}>
      <Head>
        <HeadRow>
          <HeadCell>{head1}</HeadCell>
          <HeadCell>{head2}</HeadCell>
          <HeadCell>{head3}</HeadCell>
          <HeadCell>{head4}</HeadCell>
          <HeadCell>{head5}</HeadCell>
          <HeadCell>{head6}</HeadCell>
        </HeadRow>
      </Head>
      <Body>
        {transactions.map(transaction => (
          <Row>
            <Cell>{transaction.date}</Cell>
            <Cell>{currency} {transaction.sum}</Cell>
            <Cell>{transaction.id}</Cell>
            <Cell>{transaction.name}</Cell>
            <Cell><Stars position={transaction.rating} /></Cell>
            <Cell>{transaction.feedback}</Cell>
          </Row>
        ))}
      </Body>
    </Table>
  )
}

const Empty = styled(EmptyBase)`
  margin-top: 28px;
`
