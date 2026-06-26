export const BackIcon = ({active}) => {
  const opacity = active ? '1' : '0.4'

  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="8" height="13" viewBox="0 0 8 13" fill="none">
      <path d="M6.5 1L1 6.5L6.5 12" stroke="#272728" stroke-opacity={opacity} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  )
}
