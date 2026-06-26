export const CheckCircle = ({className, active}) => {
  if (active) return (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="16" fill="#F86E43"/>
      <path d="M11 16.7935L14.4565 20L22 13" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  )
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="15.25" stroke="#DCDDE1" stroke-width="1.5"/>
    </svg>
  )
}
