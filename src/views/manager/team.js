import {useEffect, useState} from 'react'
import styled from 'styled-components'

import {manager as manager_api} from 'api'
import {useTipsContext, useLang} from 'lib'
import {useInit} from 'lib/manager/init'
import {
  Search as SearchBase,
  OutboxButton as AddBase
} from 'components/forms'
import {
  Root,
  Content,
  Container as ContainerBase
} from 'components/page'
import {SideBar} from './components/side-bar'
import {Header} from './components/header'
import {TeamTable} from './components/team-table'
import {TeamList} from './components/team-list'
import {AddEmployeeModal} from './components/add-employee-modal'

export const Team = () => {
  const [employees, set_employees] = useState()
  const [search, set_search] = useState()
  const [is_add_modal, set_is_add_modal] = useState(false)
  const {add} = useLang(lang => lang.manager.team)
  useInit()
  const {token} = useTipsContext()

  const load_employees = async search => {
    const employess_res = await manager_api.get_employees(search, token)
    if (employess_res.employees)
      set_employees(employess_res.employees)
  }

  useEffect(() => {
    if (!token) return
    load_employees()
  }, [token])

  useEffect(() => {
    if (!search) {
      load_employees()
    } else {
      load_employees(search)
    }
  }, [search])

  const open_add_modal = () => {
    set_is_add_modal(true)
  }

  const close_add_modal = () => {
    set_is_add_modal(false)
  }

  const on_remove = () => {
    load_employees()
  }

  const on_create = () => {
    load_employees()
  }

  const on_search = val => set_search(val)

  return (
    <Root>
      <SideBar current={'team'} />
      <Content>
        <Header current={'team'} />
        <Container>
          <Search onSearch={on_search} />
          <AddButton onClick={open_add_modal}>{add}</AddButton>
          <Table employees={employees} onRemove={on_remove} onCreate={on_create} />
          <List employees={employees} />
        </Container>
      </Content>
      {is_add_modal ? (
        <AddEmployeeModal onClose={close_add_modal} />
      ) : null}
    </Root>
  )
}

const Container = styled(ContainerBase)`
  margin-bottom: 40px;
`

const Search = styled(SearchBase)`
  margin-top: 36px;
`

const Table = styled(TeamTable)`
  margin-top: 28px;
`

const List = styled(TeamList)`
  margin-top: 20px;
`

const AddButton = styled(AddBase)`
  display: none;
  margin-top: 20px;

  @media (max-width: 768px) {
    display: block;
    background-color: #ffffff;
  }
`
