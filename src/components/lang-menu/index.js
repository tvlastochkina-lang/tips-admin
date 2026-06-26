import {useState, useEffect, useRef} from 'react'
import styled from 'styled-components'

import {useTipsContext} from 'lib'

const is_parent = parent_el => el => {
  if (!el) return false
  if (el === parent_el) return true
  return is_parent(parent_el)(el.parentElement)
}

const get_lang = value => {
  switch (value) {
    case 'en-US': return 'English'
    case 'tr-TR': return 'Türkçe'
  }
}

export const LangMenu = ({className, isMob}) => {
  const [is_lang_menu, set_is_lang_menu] = useState(false)
  const menu_ref = useRef()
  const {lang, select_lang} = useTipsContext()

  useEffect(() => {
    const handler = e => {
      if (!menu_ref || !menu_ref.current) return
      if (is_parent(menu_ref.current)(e.target)) return
      set_is_lang_menu(false)
    }
    document.body.addEventListener('click', handler)
    return () => {
      document.body.removeEventListener('click', handler)
    }
  }, [])

  const select = value => e => {
    e.preventDefault()
    e.stopPropagation()
    localStorage.setItem('storage_lang', value)
    select_lang(value)
    set_is_lang_menu(false)
  }

  const lang_toggle = e => {
    e.preventDefault()
    e.stopPropagation()
    set_is_lang_menu(lang => !lang)
  }

  return (
    <Lang className={className} onClick={lang_toggle} isMob={isMob}>
      <Icon src="/icons/lang.svg" />
      <Current>{get_lang(lang.current)}</Current>
      {is_lang_menu ? (
        <Menu ref={menu_ref}>
          <Item onClick={select('en-US')}>English</Item>
          <Item onClick={select('tr-TR')}>Türkçe</Item>
        </Menu>
      ) : null}
    </Lang>
  )
}

const Lang = styled.div`
  hieght: 24px;
  min-width: 94px;
  position: relative;
  display: flex;
  justify-content: stretch;
  align-items: center;
  gap: 8px;
  cursor: pointer;

  @media (max-width: 768px) {
    gap: 12px;
    display: ${props => props.isMob ? 'flex' : 'none'};
  }
`

const Icon = styled.img`
  width: 24px;
  height: 24px;
  object-fit: contain;
`

const Current = styled.div`
  flex: 1 0;
  height: 24px;
  line-height: 24px;
  font-size: 14px;
  font-weight: 500;
  color: #272728;

  @media (max-width: 768px) {
    font-size: 18px;
  }
`

const Menu = styled.ul`
  position: absolute;
  top: 38px;
  left: 0;
  right: 0;
  width: 94px;
  background: #FFFFFF;
  box-shadow: 0px 12px 16px rgba(21, 24, 38, 0.06);
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 8px;
`

const Item = styled.li`
  margin: 0 8px;
  height: 30px;
  line-height: 30px;
  text-align: center;
  cursor: pointer;
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  color: #272728;
  border-radius: 8px;

  &:first-child {
    margin-top: 12px;
  }

  &:last-child {
    margin-bottom: 12px;
  }

  &:hover {
    background: #F8F8FA;
  }
`
