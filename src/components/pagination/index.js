import styled from 'styled-components'

import {
  Container,
  Arrow,
  Pages,
  Page
} from './elements'
import {BackIcon} from 'components/icons'
import {ForwardIcon} from 'components/icons'

export const Pagination = ({className, current, total, toPage}) => {
  const is_back = current > 1
  const is_forward = current < total

  if (total < 2) return <></>

  const to_back = () => {
    if (is_back) toPage(current - 1)
  }

  const to_next = () => {
    if (is_forward) toPage(current + 1)
  }

  const to_first = () => toPage(1)

  const to_last = () => toPage(total)

  const is_head = current > 2 && total > 3

  const is_tail = current < total - 1 && total > 3

  const main = () => {
    if (total === 2) return (
      <>
        <Page active={current === 1} onClick={() => toPage(1)}>1</Page>
        <Page active={current === 2} onClick={() => toPage(2)}>2</Page>
      </>
    )
    if (current === 1 ) return (
      <>
        <Page active onClick={() => toPage(1)}>1</Page>
        <Page onClick={() => toPage(2)}>2</Page>
        <Page onClick={() => toPage(3)}>3</Page>
      </>
    )
    if (current === total) return (
      <>
        <Page onClick={() => toPage(current - 2)}>{current - 2}</Page>
        <Page onClick={() => toPage(current - 1)}>{current - 1}</Page>
        <Page active onClick={() => toPage(current)}>{current}</Page>
      </>
    )
    return (
      <>
        <Page onClick={() => toPage(current - 1)}>{current - 1}</Page>
        <Page active onClick={() => toPage(current)}>{current}</Page>
        <Page onClick={() => toPage(current + 1)}>{current + 1}</Page>
      </>
    )
  }

  return (
    <Container className={className}>
      <Arrow onClick={to_back}><BackIcon active={is_back} /></Arrow>
      <Pages>
        {is_head ? (
          <>
            <Page onClick={to_first} active={current === 1}>1</Page>
            <Page>...</Page>
          </>
        ) : null}
        {main()}
        {is_tail ? (
          <>
            <Page>...</Page>
            <Page onClick={to_last} active={current === total}>{total}</Page>
          </>
        ) : null}
      </Pages>
      <Arrow onClick={to_next}><ForwardIcon active={is_forward} /></Arrow>
    </Container>
  )
}
