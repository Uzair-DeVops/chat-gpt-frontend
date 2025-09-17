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
        className="w-full rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 border-0 flex items-center justify-between hover:bg-gray-700/50 focus:outline-none"
        style={{ 
          backgroundColor: '#2d3748', 
          color: 'white'
        }}
      >
        <div className="flex items-center gap-2">
          <span className="text-sm">{selectedOption?.label || placeholder}</span>
        </div>
        <span className="material-symbols-outlined text-sm text-gray-300 transition-transform duration-200" style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
          expand_more
        </span>
      </button>
      
      {isOpen && (
        <div 
          className="absolute top-full left-0 mt-1 w-full rounded-lg shadow-xl z-50 overflow-hidden"
          style={{ backgroundColor: '#1a202c' }}
        >
          <div className="py-2">
            {options.map((option, index) => (
              <button
                key={option.value}
                onClick={() => handleSelect(option)}
                className="w-full text-left flex items-center justify-between px-4 py-3 hover:bg-gray-700/30 transition-colors duration-150"
              >
                <div className="flex items-center gap-3">
                  {option.icon && <span className="text-sm">{option.icon}</span>}
                  <div>
                    <div className="text-white text-sm font-medium">{option.label}</div>
                    {option.description && (
                      <div className="text-xs text-gray-400 mt-1">
                        {option.description}
                      </div>
                    )}
                  </div>
                </div>
                {selectedValue === option.value && (
                  <span className="material-symbols-outlined text-sm text-white">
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
