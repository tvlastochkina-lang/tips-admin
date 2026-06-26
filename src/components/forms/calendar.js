import {useState, useEffect} from 'react'
import styled from 'styled-components'
import DatePickerBase from 'react-calendar'



export const Calendar = ({className, value, onChange}) => {
  const [is_show, set_is_show] = useState(false)

  useEffect(() => {
    if (!is_show) return
    const handler = e => {
      set_is_show(false)
    }
    document.body.addEventListener('click', handler)
    return () => {
      document.body.removeEventListener('click', handler)
    }
  }, [is_show])

  const open_calendar = e => {
    e.stopPropagation()
    set_is_show(val => !val)
  }

  const on_date_picker_container_click = e => {
    e.stopPropagation()
  }

  const on_range = value => {
    set_is_show(false)
    onChange(value)
  }

  return (
    <Container className={className} onClick={open_calendar}>
      <CalendarIcon src="/icons/calendar.svg" />
      <Text>{value[0].toLocaleDateString('ru-ru')} - {value[1].toLocaleDateString('ru-ru')}</Text>
      <DownIcon src="/icons/down.svg" />
      {is_show ? (
        <DatePickerContainer onClick={on_date_picker_container_click}>
          <DatePicker
            onChange={on_range}
            value={value}
            returnValue="range"
            selectRange={true}
          />
        </DatePickerContainer>
      ) : null}
    </Container>
  )
}

const Container = styled.div`
  height: 48px;
  width: 252px;
  border-radius: 12px;
  border: 1px solid #f1f1f2;
  background: #ffffff;
  display: flex;
  justify-content: stretch;
  align-items: center;
  gap: 9px;
  position: relative;
  cursor: pointer;

  @media (max-width: 768px) {
    width: auto;
  }
`

const DatePickerContainer = styled.div`
  position: absolute;
  width: 320px;
  min-width: 320px;
  top: 54px;
  left: 0;
`

const DatePicker = styled(DatePickerBase)`
  width: 320px;
  min-width: 320px;
`

const CalendarIcon = styled.img`
  width: 20px;
  height: 20px;
  margin-left: 16px;
  object-fit: contain;
`

const DownIcon = styled.img`
  width: 20px;
  height: 20px;
  margin-right: 16px;
  object-fit: contain;
`

const Text = styled.div`
  flex: 1 0;
  height: 20px;
  line-height: 20px;
  color: #272728;
  font-size: 14px;
  font-weight: 500;
`
