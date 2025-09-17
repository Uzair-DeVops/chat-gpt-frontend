import React from 'react'

const ThinkingProcess = ({ steps }) => {
  return (
    <div className="flex justify-start">
      <div className="max-w-3xl rounded-lg rounded-bl-sm p-4" style={{ backgroundColor: 'var(--input-bg)', color: 'white' }}>
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--primary-color)' }}>
            <span className="text-sm font-bold">AI</span>
          </div>
          <div className="flex-1">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-lg">✨</span>
                <h3 className="text-lg font-semibold">Thinking Process</h3>
                <span className="material-symbols-outlined text-sm opacity-70">expand_more</span>
              </div>
              
              <div className="space-y-3">
                {steps.map((step) => (
                  <div key={step.id} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5" style={{
                      backgroundColor: step.status === 'completed' ? 'var(--primary-color)' : 'var(--text-secondary)',
                      opacity: step.status === 'completed' ? 1 : 0.5
                    }}>
                      {step.status === 'completed' ? (
                        <span className="material-symbols-outlined text-xs text-white">check</span>
                      ) : step.status === 'pending' ? (
                        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      ) : (
                        <span className="material-symbols-outlined text-xs text-white opacity-50">
                          {step.icon === 'search' ? 'search' : step.icon === 'database' ? 'storage' : 'lightbulb'}
                        </span>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-sm">{step.title}</h4>
                        {step.status === 'completed' && (
                          <span className="material-symbols-outlined text-xs" style={{ color: 'var(--primary-color)' }}>check_circle</span>
                        )}
                      </div>
                      <p className="text-xs mt-1 opacity-70">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ThinkingProcess
