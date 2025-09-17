import React from 'react'

const Input = ({ 
  type = 'text',
  placeholder = '',
  value,
  onChange,
  disabled = false,
  className = '',
  label = '',
  error = '',
  ...props 
}) => {
  const baseClasses = 'w-full rounded-md border transition-all duration-200 focus:ring-2 focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)]'
  const inputClasses = `${baseClasses} ${className}`
  
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
          {label}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={inputClasses}
        style={{ 
          backgroundColor: 'var(--input-bg)', 
          borderColor: error ? 'red-500' : 'var(--border-color)',
          color: 'var(--text-primary)'
        }}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  )
}

export default Input
