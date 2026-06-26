export {useCoeff} from './coeff'
export {TipsProvider, useTipsContext} from './context'
export {useLang} from './lang'

export const to_date = date_str => {
  if (!date_str) return ''
  return date_str.split('T')[0]
}
