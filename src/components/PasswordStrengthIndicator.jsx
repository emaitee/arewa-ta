import { useState, useEffect } from 'react'
import { Check, X } from 'lucide-react'

const PasswordStrengthIndicator = ({ password, showRequirements = true }) => {
  const [strength, setStrength] = useState(0)
  const [requirements, setRequirements] = useState({
    minLength: false,
    hasUppercase: false,
    hasLowercase: false,
    hasNumber: false,
    hasSpecialChar: false
  })

  useEffect(() => {
    const newRequirements = {
      minLength: password.length >= 8,
      hasUppercase: /[A-Z]/.test(password),
      hasLowercase: /[a-z]/.test(password),
      hasNumber: /\d/.test(password),
      hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    }

    setRequirements(newRequirements)

    // Calculate strength score
    const score = Object.values(newRequirements).filter(Boolean).length
    setStrength(score)
  }, [password])

  const getStrengthColor = () => {
    if (strength <= 2) return 'bg-accent-500'
    if (strength <= 3) return 'bg-yellow-500'
    if (strength <= 4) return 'bg-primary-400'
    return 'bg-primary-500'
  }

  const getStrengthText = () => {
    if (strength <= 2) return 'Weak'
    if (strength <= 3) return 'Fair'
    if (strength <= 4) return 'Good'
    return 'Strong'
  }

  const getStrengthTextColor = () => {
    if (strength <= 2) return 'text-accent-600'
    if (strength <= 3) return 'text-yellow-600'
    if (strength <= 4) return 'text-primary-600'
    return 'text-primary-600'
  }

  if (!password) return null

  return (
    <div className="mt-2">
      {/* Strength Bar */}
      <div className="flex items-center space-x-2 mb-2">
        <div className="flex-1 bg-neutral-200 rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all duration-300 ${getStrengthColor()}`}
            style={{ width: `${(strength / 5) * 100}%` }}
          />
        </div>
        <span className={`text-sm font-medium ${getStrengthTextColor()}`}>
          {getStrengthText()}
        </span>
      </div>

      {/* Requirements List */}
      {showRequirements && (
        <div className="space-y-1">
          <RequirementItem 
            met={requirements.minLength} 
            text="At least 8 characters" 
          />
          <RequirementItem 
            met={requirements.hasUppercase} 
            text="One uppercase letter" 
          />
          <RequirementItem 
            met={requirements.hasLowercase} 
            text="One lowercase letter" 
          />
          <RequirementItem 
            met={requirements.hasNumber} 
            text="One number" 
          />
          <RequirementItem 
            met={requirements.hasSpecialChar} 
            text="One special character (!@#$%^&*)" 
          />
        </div>
      )}
    </div>
  )
}

const RequirementItem = ({ met, text }) => (
  <div className={`flex items-center space-x-2 text-xs ${met ? 'text-primary-600' : 'text-neutral-500'}`}>
    {met ? (
      <Check size={12} className="text-primary-600" />
    ) : (
      <X size={12} className="text-neutral-400" />
    )}
    <span>{text}</span>
  </div>
)

export default PasswordStrengthIndicator