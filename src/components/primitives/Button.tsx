import React from 'react'
import clsx from 'clsx'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'danger'
}

export const Button: React.FC<ButtonProps> = ({ variant='primary', className, children, ...rest }) => {
  const base = 'px-3 py-1.5 rounded-md font-medium focus-visible:outline-none focus-visible:ring'
  const styles = {
    primary: 'bg-primary-600 text-white hover:bg-primary-700',
    ghost: 'bg-transparent text-primary-600 hover:underline',
    danger: 'bg-red-600 text-white hover:bg-red-700'
  }
  return (
    <button className={clsx(base, styles[variant], className)} {...rest}>
      {children}
    </button>
  )
}
export default Button
