import {useState, useEffect} from 'react'
import styled from 'styled-components'

import {manager as manager_api} from 'api'
import {useTipsContext, useLang} from 'lib'
import {useInit} from 'lib/manager/init'
import {
  Root,
  Content,
  Container as ContainerBase
} from 'components/page'
import {SideBar} from './components/side-bar'
import {Header} from './components/header'
import {
  Calendar as CalendarBase,
  Search as SearchBase,
  Download as DownloadBase
} from 'components/forms'
import {TransactionsList as ListBase} from './components/transactions-list'
import {TransactionsTable as TableBase} from './components/transactions-table'
import {Pagination as PaginationBase} from 'components/pagination'

const
  current = new Date(),
  year = current.getFullYear(),
  month = current.getMonth(),
  first_day = new Date(year, month, 1),
  last_day = new Date(year, month + 1, 0)

const get_head_zero = num => num > 9 ? num.toString() : `0${num}`

const get_date = date => {
  const year = date.getFullYear()
  const month = date.getMonth()
  const day = date.getDate()
  return `${year}-${get_head_zero(month + 1)}-${get_head_zero(day)}`
}

const init_balance = {
  sum_total: 0,
  sum_average: 0,
  tcount: 0
}

export const Statistic = () => {
  const [transactions, set_transactions] = useState()
  const [balance, set_balance] = useState(init_balance)
  const [page, set_page] = useState(1)
  const [pages, set_pages] = useState(1)
  const [search, set_search] = useState()
  const [range, set_range] = useState([first_day, last_day])
  const {
    download,
    total,
    average,
    amount
  } = useLang(lang => lang.manager.statistic)
  const {currency} = useLang()
  useInit()
  const {token} = useTipsContext()

  const load_transactions = async search => {
    const args = {
      daten: get_date(range[0]),
      datep: get_date(range[1]),
      q: search,
      page
    }
    const transactions_res = await manager_api.transactions(args, token)
    if (transactions_res.manager) {
      set_transactions(transactions_res.manager.transactions)
      set_pages(transactions_res.manager.pages)
    }
  }

  const load_balance = async () => {
    const args = {
      daten: get_date(range[0]),
      datep: get_date(range[1])
    }
    const balance_res = await manager_api.balance(args, token)
    if (balance_res.manager) {
      set_balance(balance_res.manager.balance)
    }
  }

  useEffect(() => {
    if (!token) return
    load_transactions()
    load_balance()
  }, [token])

  useEffect(() => {
    if (!token) return
    if (!search) {
      load_transactions()
    } else {
      load_transactions(search)
    }
  }, [search, range, page])

  const on_search = val => set_search(val)

  const on_download = () => {
    const args = {
      daten: get_date(range[0]),
      datep: get_date(range[1])
    }
    manager_api
      .transactions_download(args, token)
      .then(res => res.blob())
      .then(blob => {
        const file = window.URL.createObjectURL(blob)
        const a_tag = document.createElement('a')
        a_tag.href = file
        a_tag.download = 'report.xlsx'
        document.body.appendChild(a_tag)
        a_tag.click()
        a_tag.remove()
      })
  }

  return (
    <Root>
      <SideBar current={'statistic'} />
      <Content>
        <Header current={'statistic'} />
        <Container>
          <Tools>
            <Calendar value={range} onChange={set_range} />
            <Search onSearch={on_search} />
            <Download text={download} onDownload={on_download} />
          </Tools>
          <Gauges>
            <Gauge>
              <Label>{total}</Label>
              <Value>{currency} {balance.sum_total}</Value>
            </Gauge>
            <Gauge>
              <Label>{average}</Label>
              <Value>{currency} {balance.sum_average}</Value>
            </Gauge>
            <Gauge>
              <Label>{amount}</Label>
              <Value>{balance.tcount}</Value>
            </Gauge>
          </Gauges>
          <Table transactions={transactions} />
          <List transactions={transactions} />
          <Pagination current={page} total={pages} toPage={value => set_page(value)} />
        </Container>
      </Content>
    </Root>
  )
}

const Container = styled(ContainerBase)`
  margin-bottom: 40px;
`

const Tools = styled.div`
  margin-top: 34px;
  display: grid;
  grid-template-columns: auto auto 1fr auto;
  gap: 12px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto auto;
    gap: 0;
  }
`

const Calendar = styled(CalendarBase)`
  grid-column: 1;

  @media (max-width: 768px) {
    grid-row: 3;
    margin-top: 12px;
  }
`

const Search = styled(SearchBase)`
  grid-column: 2;

  @media (max-width: 768px) {
    grid-column: 1;
    grid-row: 2;
    margin-top: 22px;
  }
`

const Download = styled(DownloadBase)`
  grid-column: 4;

  @media (max-width: 768px) {
    grid-column: 1;
    grid-row: 1;
  }
`

const Gauges = styled.div`
  margin-top: 25px;
  display: flex;
  justify-content: stretch;
  align-items: center;
  gap: 16px;

  @media (max-width: 768px) {
    margin-top: 24px;
    flex-direction: column;
    justify-content: start;
    align-items: stretch;
    gap: 8px;
  }
`

const Gauge = styled.div`
  flex: 1 0;
  height: 116px;
  border-radius: 14px;
  border: 1px solid #F1F1F2;
  background-color: #ffffff;
  background-image: url('/images/border.svg');
  background-position: left top;
  background-repeat: no-repeat;
  background-size: 12px 116px;
  display: flex;
  flex-direction: column;
  align-items: stretch;

  @media (max-width: 768px) {
    flex: 1 0 84px;
    height: 84px;
    background-size: 12px 84px;
  }
`

const Label = styled.div`
  margin: 25px 0 0 34px;
  height: 20px;
  line-height: 20px;
  font-size: 14px;
  font-weight: 400;
  color: #9DA1AA;

  @media (max-width: 768px) {
    margin: 14px 0 0 34px;
  }
`

const Value = styled.div`
  margin: 7px 0 0 34px;
  height: 35px;
  line-height: 35px;
  font-size: 24px;
  font-weight: 400;
  color: #272728;

  @media (max-width: 768px) {
    margin: 0 0 0 34px;
  }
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
