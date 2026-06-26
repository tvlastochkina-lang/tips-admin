import styled from 'styled-components'

export const Items = styled.div`
  display: none;

  @media (max-width: 768px) {
    display: flex;
    flex-direction: column;
    gap: 8px;
    align-items: stretch;
  }
`

export const Item = styled.div`
  border-radius: 14px;
  border: 1px solid #F1F1F2;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: stretch;
`

export const Container = styled.div`
  margin: 12px 20px 16px 24px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
`

export const Row = styled.div`
  display: flex;
  justify-content: stretch;
  align-items: center;
  height: 20px;
`

export const Header = styled(Row)`
  height: 26px;
`

export const Fields = styled.div`
  margin-top: 12px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 8px;
`

export const Field = styled.div`
  flex: 1 0;
  height: 20px;
  line-height: 20px;
  color: #9DA1AA;
  font-size: 14px;
  font-weight: 400;
`

export const Value = styled.div`
  height: 20px;
  line-height: 20px;
  color: #272728;
  font-size: 14px;
  font-weight: 400;
`

export const TextBlock = styled.div`
  border-radius: 8px;
  background: #F8F8FA;
  display: flex;
  flex-direction: column;
  align-items: stretch;
`

export const Text = styled.div`
  margin: 8px 12px;
  line-height: 19px;
  font-size: 14px;
  font-weight: 400;
  color: #272728;
`

export const Empty = styled.div`
  height: 26px;
  line-height: 26px;
  text-align: center;
  font-size: 18px;
  font-weight: 400;
  color: #272728;
  display: none;

  @media (max-width: 768px) {
    display: block;
  }
`
