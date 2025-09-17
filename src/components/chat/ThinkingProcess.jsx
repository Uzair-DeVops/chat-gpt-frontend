import React from 'react'

const ThinkingProcess = () => {
  return (
    <div className="flex justify-start">
      <div className="rounded-lg rounded-bl-sm p-4" style={{ backgroundColor: 'var(--input-bg)', color: 'white' }}>
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--primary-color)' }}>
            <span className="text-sm font-bold">AI</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ThinkingProcess
