import styled from 'styled-components'

export const Table = styled.table`
  border: none;
  border-collapse: separate;
  border-spacing: 0 2px;

  @media (max-width: 768px) {
    display: none;
  }
`

export const Head = styled.thead`
  height: 48px;
`

export const HeadRow = styled.tr`
  height: 48px;
  border: 1px solid #F1F1F2;
`

export const HeadCell = styled.th`
  color: #9DA1AA;
  font-size: 14px;
  font-weight: 500;
  height: 48px;
  line-height: 48px;
  padding: 0 16px;
  text-align: left;
  background-color: #ffffff;

  &:first-child {
    border-top-left-radius: 14px;
    border-bottom-left-radius: 14px;
  }

  &:last-child {
    border-top-right-radius: 14px;
    border-bottom-right-radius: 14px;
  }
`

export const Body = styled.tbody`
  &:before {
    content: "@";
    display: block;
    line-height: 12px;
    text-indent: -99999px;
  }
`

export const Row = styled.tr`
  height: 63px;
`

export const Cell = styled.td`
  color: #272728;
  font-size: 14px;
  font-weight: 500;
  height: 63px;
  line-height: 63px;
  padding: 0 16px;
  background-color: #ffffff;

  &:first-child {
    border-top-left-radius: 14px;
    border-bottom-left-radius: 14px;
  }

  &:last-child {
    border-top-right-radius: 14px;
    border-bottom-right-radius: 14px;
  }
`

export const Link = styled(Cell)`
  text-decoration: underline;
  cursor: pointer;
`

const status_background = props => {
  if (props.success) return '#E0FFD4'
  if (props.error) return '#FFE3D4;'
}

const status_color = props => {
  if (props.success) return '#0CCA2A'
  if (props.error) return '#FD693A;'
}

export const Status = styled.span`
  display: inline-block;
  height: 25px;
  line-height: 25px;
  padding: 0 12px;
  border-radius: 14px;
  background: ${status_background};
  color: ${status_color};
`

export const ActionImg = styled.img`
  cursor: pointer;
  margin-top: 18px;
`

export const Action = styled.div`
  height: 48px;
  display: flex;
  justify-content: end;
  align-items: center;
  cursor: pointer;
`

export const ActionText = styled.div`
  margin-left: 8px;
  height: 20px;
  line-height: 20px;
  color: #272728;
  font-size: 14px;
  font-weight: 500;
`

export const Empty = styled.div`
  height: 26px;
  line-height: 26px;
  text-align: center;
  font-size: 18px;
  font-weight: 400;
  color: #272728;

  @media (max-width: 768px) {
    display: none;
  }
`
