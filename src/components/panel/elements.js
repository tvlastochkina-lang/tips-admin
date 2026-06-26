import styled from 'styled-components'

export const Panel = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
`

export const Header = styled.div`
  display: flex;
  justify-content: stretch;
`

export const Title = styled.div`
  flex: 1 0;
  line-height: 29px;
  color: #272728;
  font-size: 20px;
  font-weight: 500;

  @media (max-width: 768px) {
    font-size: 18px;
    font-weight: 400;
    line-height: 23px;
  }
`

export const Tool = styled.div`
  margin-top: 5px;
  display: flex;
`

export const ToolIcon = styled.img`
  width: 20px;
  height: 20px;
  object-fit: contain;
  cursor: pointer;

  @media (max-width: 768px) {
    margin-top: 2px;
    width: 16px;
    height: 16px;
  }
`

export const ToolText = styled.div`
  margin-left: 6px;
  height: 20px;
  line-height: 20px;
  color: #272728;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;

  @media (max-width: 768px) {
    display: none;
  }
`

export const ToolMobText = styled(ToolText)`
  display: none;

  @media (max-width: 768px) {
    display: block;
  }
`

export const Paper = styled.div`
  border-radius: 14px;
  border: 1px solid #f1f1f2;
  background: #ffffff;

  @media (max-width: 768px) {
    border-radius: 12px;
  }
`

export const Lines = styled.div`
  margin-top: 15px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 2px;

  @media (max-width: 768px) {
    margin-top: 12px;
    gap: 4px;
  }
`

export const Line = styled.div`
  height: 61px;
  border-radius: 14px;
  border: 1px solid #f1f1f2;
  background: #ffffff;
  display: flex;
  justify-content: stretch;
  align-items: center;

  @media (max-width: 768px) {
    border-radius: 12px;
    height: 66px;
    display: grid;
    grid-template-columns: 1fr 72px;
    align-items: start;
  }
`

export const EmptyLine = styled.div`
  height: 60px;
  line-hieght: 60px;
  text-align: center;
  color: #9DA1AA;
  font-size: 20px;
  font-weight: 400;
`

export const Text = styled.div`
  margin-left: 24px;
  flex: 1 0;
  color: #272728;
  font-size: 16px;
  font-weight: 500;

  @media (max-width: 768px) {
    grid-row: 1;
    grid-column: 1;
    margin-top: 11px;
    margin-left: 16px;
    height: 20px;
    line-height: 20px;
    font-size: 14px;
    font-weight: 400;
  }
`

export const Data = styled.div`
  margin-right: 24px;
  margin-left: 24px;
  color: #272728;
  font-size: 16px;
  font-weight: 500;

  @media (max-width: 768px) {
    grid-row: 2;
    grid-column: 1;
    margin-top: 2px;
    margin-left: 16px;
    height: 20px;
    line-height: 20px;
    font-size: 14px;
    font-weight: 400;
    color: #9DA1AA;
  }
`

export const IconButton = styled.img`
  margin-left: 24px;
  margin-right: 24px;
  width: 24px;
  height: 24px;
  object-fit: contain;
  cursor: pointer;

  @media (max-width: 768px) {
    grid-row: 1 / 3;
    grid-column: 2;
    align-self: center;
  }
`

export const Action = styled.div`
  color: #272728;
  font-size: 14px;
  font-weight: 500;
  text-decoration: underline;
  cursor: pointer;
`
