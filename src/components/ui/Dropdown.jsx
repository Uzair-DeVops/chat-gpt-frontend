import React, { useState, useRef, useEffect } from 'react'

const Dropdown = ({ 
  options = [],
  selectedValue,
  onSelect,
  placeholder = 'Select an option',
  className = '',
  disabled = false
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef(null)
  
  const selectedOption = options.find(option => option.value === selectedValue)
  
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])
  
  const handleSelect = (option) => {
    onSelect(option.value)
    setIsOpen(false)
  }
  
  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className="w-full rounded-lg px-4 py-2 pr-8 font-semibold transition-colors focus:ring-2 border-0 flex items-center justify-between"
        style={{ 
          backgroundColor: 'var(--input-bg)', 
          color: 'white'
        }}
      >
        <span>{selectedOption?.label || placeholder}</span>
        <span className="material-symbols-outlined text-base">
          {isOpen ? 'expand_less' : 'expand_more'}
        </span>
      </button>
      
      {isOpen && (
        <div 
          className="absolute top-full left-0 mt-2 w-full rounded-lg shadow-lg z-10"
          style={{ backgroundColor: 'var(--sidebar-bg)' }}
        >
          <div className="p-2">
            {options.map((option) => (
              <button
                key={option.value}
                onClick={() => handleSelect(option)}
                className="w-full text-left flex items-center gap-3 p-3 rounded-md hover:bg-[var(--input-bg)] transition-colors"
              >
                {option.icon && <span className="text-lg">{option.icon}</span>}
                <div className="flex-1">
                  <div className="text-white font-medium">{option.label}</div>
                  {option.description && (
                    <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                      {option.description}
                    </div>
                  )}
                </div>
                {selectedValue === option.value && (
                  <span className="material-symbols-outlined text-sm" style={{ color: 'var(--primary-color)' }}>
                    check
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Dropdown
