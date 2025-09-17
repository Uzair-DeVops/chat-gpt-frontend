import { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'

function SignupForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleInputChange = (field) => (e) => {
    const value = field === 'agreeToTerms' ? e.target.checked : e.target.value
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const validateForm = () => {
    if (!formData.name.trim()) {
      setError('Name is required')
      return false
    }
    if (!formData.email.trim()) {
      setError('Email is required')
      return false
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters')
      return false
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return false
    }
    if (!formData.agreeToTerms) {
      setError('You must agree to the terms and conditions')
      return false
    }
    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    if (!validateForm()) {
      setIsLoading(false)
      return
    }

    try {
      console.log('Attempting registration with:', formData)
      const result = await register({
        name: formData.name,
        email: formData.email,
        password: formData.password
      })
      console.log('Registration successful:', result)
      navigate('/dashboard')
    } catch (err) {
      console.error('Registration failed:', err)
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-4">
      {/* Name Input */}
      <div className="relative">
        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary">person</span>
        <input
          className="input-primary"
          placeholder="Full Name"
          type="text"
          value={formData.name}
          onChange={handleInputChange('name')}
          required
          disabled={isLoading}
        />
      </div>

      {/* Email Input */}
      <div className="relative">
        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary">mail</span>
        <input
          className="input-primary"
          placeholder="Email"
          type="email"
          value={formData.email}
          onChange={handleInputChange('email')}
          required
          disabled={isLoading}
        />
      </div>

      {/* Password Input */}
      <div className="relative">
        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary">lock</span>
        <input
          className="input-primary"
          placeholder="Password"
          type="password"
          value={formData.password}
          onChange={handleInputChange('password')}
          required
          disabled={isLoading}
        />
      </div>

      {/* Confirm Password Input */}
      <div className="relative">
        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary">lock</span>
        <input
          className="input-primary"
          placeholder="Confirm Password"
          type="password"
          value={formData.confirmPassword}
          onChange={handleInputChange('confirmPassword')}
          required
          disabled={isLoading}
        />
      </div>

      {/* Terms and Conditions */}
      <div className="flex items-start space-x-3">
        <input
          type="checkbox"
          id="agreeToTerms"
          checked={formData.agreeToTerms}
          onChange={handleInputChange('agreeToTerms')}
          className="mt-1 h-4 w-4 text-primary-600 bg-dark-input border-dark-input rounded focus:ring-primary-500 focus:ring-2"
          disabled={isLoading}
        />
        <label htmlFor="agreeToTerms" className="text-sm text-secondary">
          I agree to the{' '}
          <a href="#" className="text-accent hover:text-primary-700 transition-colors">
            Terms and Conditions
          </a>{' '}
          and{' '}
          <a href="#" className="text-accent hover:text-primary-700 transition-colors">
            Privacy Policy
          </a>
        </label>
      </div>

      {/* Error Message */}
      {error && (
        <div className="text-sm text-red-400 bg-red-400/10 p-3 rounded-md animate-slide-down">
          {error}
        </div>
      )}

      {/* Signup Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="btn-primary w-full"
      >
        {isLoading ? (
          <div className="flex items-center justify-center space-x-2">
            <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
            <span>Creating account...</span>
          </div>
        ) : (
          'Create Account'
        )}
      </button>
    </form>
  )
}

export default SignupForm
