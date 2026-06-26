import {useRef, useState, useEffect} from 'react'

export const useCoeff = base => {
  const container_ref = useRef()
  const [coeff, set_coeff] = useState(1)

  useEffect(() => {
    if (!container_ref || !container_ref.current) return
    window.setTimeout(() => {
      if (!container_ref || !container_ref.current) return
      const actual_width = container_ref.current.offsetWidth
      const coeff = actual_width / base
      set_coeff(coeff)
    }, 100)
  }, [container_ref, base])

  return ({container_ref, coeff})
}
