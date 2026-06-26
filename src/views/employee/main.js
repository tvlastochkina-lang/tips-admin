import {useState, useEffect} from 'react'
import styled from 'styled-components'

import {employee as employee_api} from 'api'
import {
  Root,
  Content,
  Container as ContainerBase
} from 'components/page'
import {SideBar} from './components/side-bar'
import {Header} from './components/header'
import {BalancePanel} from './components/balance-panel'
import {TransactionsList as ListBase} from './components/transactions-list'
import {TransactionsTable as TableBase} from './components/transactions-table'
import {Pagination as PaginationBase} from 'components/pagination'
import {transactions} from 'data/transactions'
import {useInit} from 'lib/employee/init'
import {useSimple} from 'lib/employee/simple'
import {useTipsContext} from 'lib'

export const Main = () => {
  const {employee} = useTipsContext()
  const [page, set_page] = useState(1)
  const [pages, set_pages] = useState(1)
  const [transactions, set_transactions] = useState()
  const [balance, set_balance] = useState(0)
  useInit()
  const {token} = useTipsContext()

  useEffect(() => {
    if (!token) return
    load_balance()
    //load_transactions()
  }, [token])

  useEffect(() => {
    if (!token) return
    load_transactions()
  }, [page, token])

  const load_transactions = async () => {
    const transactions_res = await employee_api.transactions(page, token)
    if (transactions_res.employee) {
      set_transactions(transactions_res.employee.transactions)
      set_pages(transactions_res.employee.pages)
    }
  }

  const load_balance = async () => {
    const balance_res = await employee_api.balance(token)
    if (balance_res.employee) {
      set_balance(balance_res.employee.balance)
    }
  }

  const to_page = val => {
    set_page(val)
    //load_transactions()
  }

  if (!employee) return <></>

  return (
    <Root>
      <SideBar current={'main'} />
      <Content>
        <Header current={'main'} />
        <Container>
          <BalancePanel balance={balance} />
          <Table transactions={transactions} />
          <List transactions={transactions} />
          <Pagination current={page} total={pages} toPage={to_page} />
        </Container>
      </Content>
    </Root>
  )
}

const Container = styled(ContainerBase)`
  margin-bottom: 40px;
`

const Table = styled(TableBase)`
  margin-top: 28px;
`

const List = styled(ListBase)`
  margin-top: 28px;
`

const Pagination = styled(PaginationBase)`
  margin-top: 26px;
  align-self: center;
`
