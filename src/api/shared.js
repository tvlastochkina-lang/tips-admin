import {enqueueSnackbar} from 'notistack'

export const result_handler = async res => {

  return res.json()
  //if (res.status < 400) return await res.json() 
  //if (res.status === 401) {
    //const error_text = await res.text()
    //console.log('IsUnauthorized')
    //console.log('Details: ', error_text)
    //return ({IsUnauthorized})
  //}
  //enqueueSnackbar('Системная ошибка', {variant: 'error'})
  //const error_text = await res.text()
  //throw new Error(error_text)
}

export const
  base_url = 'http://api-stage.for-tip.com',
  api_ver = 'api/v1',
  url = path => `${base_url}/${api_ver}/${path}`

export const get_rand = () => Math.floor(Math.random() * 100000000)
