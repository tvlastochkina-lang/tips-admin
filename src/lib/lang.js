import {useTipsContext} from 'lib'

export const useLang = selector => {
  const {lang} = useTipsContext()
  if (!selector) return lang
  return selector(lang)
}

export const useLangMenu = () => {
  const {lang, set_lang} = useTipsContext()
}
