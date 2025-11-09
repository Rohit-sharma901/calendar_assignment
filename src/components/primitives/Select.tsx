import React from 'react'

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
}

export const Select: React.FC<SelectProps> = ({ label, children, ...rest }) => {
  return (
    <label className="block text-sm">
      {label && <div className="mb-1 text-sm">{label}</div>}
      <select {...rest} className="w-full p-2 border rounded-md bg-white dark:bg-slate-700">
        {children}
      </select>
    </label>
  )
}
export default Select
