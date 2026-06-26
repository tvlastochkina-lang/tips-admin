import {useState} from 'react'
import styled from 'styled-components'

export const Download = ({className, text, onDownload}) => {
  return (
    <Container className={className} onClick={onDownload}>
      <Icon src={`/icons/download.svg`} />
      <Text>{text}</Text>
    </Container>
  )
}

const Container = styled.div`
  height: 48px;
  border-radius: 12px;
  border: 1px solid #F86E43;
  cursor: pointer;
  display: flex;
  gap: 12px;
  justify-content: center;
  align-items: center;
`

const Icon = styled.img`
  width: 20px;
  height: 20px;
  object-fit: contain;
  margin-left: 16px;
`

const Text = styled.div`
  margin-right: 16px;
  height: 20px;
  line-height: 20px;
  font-size: 14px;
  font-weight: 400;
  color: #272728;
`
