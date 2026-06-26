import styled from 'styled-components'
import InputMask from 'react-input-mask'

import {Input} from './input'

export const PhoneInput = ({className, placeholder, error, onChange}) => {
  return (
    <InputMask
      mask="+7 (999) 999-99-99"
      onChange={onChange}
    >
      {() => (
        <Input
          className={className}
          name="phone"
          type="text"
          required
          error={error}
          placeholder={placeholder}
        />
      )}
    </InputMask>
  )
}


