import {useState, useEffect} from 'react'
import styled from 'styled-components'

import {manager as manager_api} from 'api'
import {useTipsContext, useLang} from 'lib'
import {
  Back,
  Modal as ModalBase,
  Container,
  Header,
  Title,
  Close
} from 'components/modal'
import {
  Field,
  FilledButton
} from 'components/forms'

export const MainInfoModal = ({onClose}) => {
  const {
    token,
    company,
    set_company
  } = useTipsContext()

  const [name_value, set_name_value] = useState(company.name)
  const [is_name_error, set_is_name_error] = useState(false)
  const [type_org_value, set_type_org_value] = useState(company.segment)
  const [is_type_org_error, set_is_type_org_error] = useState(false)
  const [type_tips_value, set_type_tips_value] = useState(company.type_tips)
  const [is_type_tips_error, set_is_type_tips_error] = useState(false)
  const [website_value, set_website_value] = useState(company.website)
  const [email_value, set_email_value] = useState(company.email)
  const [phone_value, set_phone_value] = useState(company.phone)
  const [country_value, set_country_value] = useState(company.country)
  const [city_value, set_city_value] = useState(company.city)
  const [address_value, set_address_value] = useState(company.address)
  const {
    title,
    fields,
    save
  } = useLang(lang => lang.manager.main_info)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [])

  const on_modal_click = e => {
    e.stopPropagation()
  }

  const on_save = async () => {
    let is_error = false
    if (!name_value) {
      set_is_name_error(true)
      is_error = true
    }
    if (!type_org_value) {
      set_is_type_org_error(true)
      is_error = true
    }
    if (!type_tips_value) {
      set_is_type_tips_error(true)
      is_error = true
    }
    if (is_error)
      return
    const update_res = await manager_api.company_update({
      name: name_value,
      segment: type_org_value,
      country: country_value,
      city: city_value,
      address: address_value,
      website: website_value,
      phone: phone_value,
      email: email_value,
      client_message: ''
    }, token)
    if (update_res.company)
      set_company(update_res.company)
    onClose()
  }

  const on_name_change = e => {
    set_name_value(e.target.value)
    set_is_name_error(false)
  }

  const on_type_org_change = e => {
    set_type_org_value(e.target.value)
    set_is_type_org_error(false)
  }

  const on_type_tips_change = e => {
    set_type_tips_value(e.target.value)
    set_is_type_tips_error(false)
  }

  return (
    <Back onClick={onClose}>
      <Modal onClick={on_modal_click}>
        <Container>
          <Header>
            <Title>{title}</Title>
            <Close src="/icons/close.svg" onClick={onClose} />
          </Header>
          <NameField
            placeholder={`${fields.name} *`}
            value={name_value}
            error={is_name_error}
            onChange={on_name_change}
          />
          <OrgField
            placeholder={`${fields.type_org} *`}
            value={type_org_value}
            error={is_type_org_error}
            onChange={on_type_org_change}
          />
          <TipsField
            placeholder={`${fields.type_tips} *`}
            value={type_tips_value}
            error={is_type_tips_error}
            onChange={on_type_tips_change}
          />
          <WebsiteField
            placeholder={fields.website}
            value={website_value}
            onChange={e => set_website_value(e.target.value)}
          />
          <EmailField
            placeholder={fields.email}
            value={email_value}
            onChange={e => set_email_value(e.target.value)}
          />
          <PhoneField
            placeholder={fields.phone}
            value={phone_value}
            onChange={e => set_phone_value(e.target.value)}
          />
          <CountryField
            placeholder={fields.country}
            value={country_value}
            onChange={e => set_country_value(e.target.value)}
          />
          <CityField
            placeholder={fields.city}
            value={city_value}
            onChange={e => set_city_value(e.target.value)}
          />
          <AddressField
            placeholder={fields.address}
            value={address_value}
            onChange={e => set_address_value(e.target.value)}
          />
          <Button success onClick={on_save}>{save}</Button>
        </Container>
      </Modal>
    </Back>
  )
}

const Modal = styled(ModalBase)`
  width: 528px;

  @media (max-width: 768px) {
    width: auto;
  }
`

const NameField = styled(Field)`
  margin-top: 24px;
`

const OrgField = styled(Field)`
  margin-top: 16px;
`

const TipsField = styled(Field)`
  margin-top: 16px;
`

const WebsiteField = styled(Field)`
  margin-top: 16px;
`

const EmailField = styled(Field)`
  margin-top: 16px;
`

const PhoneField = styled(Field)`
  margin-top: 16px;
`

const CountryField = styled(Field)`
  margin-top: 16px;
`

const CityField = styled(Field)`
  margin-top: 16px;
`

const AddressField = styled(Field)`
  margin-top: 16px;
`

const Button = styled(FilledButton)`
  margin-top: 48px;

  @media (max-width: 768px) {
    width: auto;
    position: absolute;
    bottom: 34px;
    right: 24px;
    left: 24px;
  }
`
