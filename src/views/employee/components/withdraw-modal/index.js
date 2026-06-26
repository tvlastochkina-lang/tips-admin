import {useState} from 'react'

import {InitWithdraw} from './init'
import {Method} from './method'
import {Create} from './create'

const
  METHOD = 'method',
  CREATE = 'create'

export const WithdrawModal = ({onClose}) => {
  const [second, set_second] = useState()
  const [is_created, set_is_created] = useState()

  const to_method = () => set_second(METHOD)
  const to_create = () => set_second(CREATE)

  const close_second = () => set_second()

  const create = () => {
    set_is_created(true)
    set_second()
  }

  return (
    <>
      <InitWithdraw
        onClose={onClose}
        onMethod={to_method}
        isHide={!!second}
        isCreated={is_created} />
      {second === METHOD ? (
        <Method onClose={close_second} onCreate={to_create} />
      ) : null}
      {second === CREATE ? (
        <Create onClose={close_second} onCreate={create} />
      ) : null}
    </>
  )
}
