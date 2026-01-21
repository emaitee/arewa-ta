import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

const PasswordField = ({ 
  label, 
  name, 
  value, 
  onChange, 
  placeholder = "Enter password",
  required = true,
  className = "",
  showStrength = false,
  children
}) => {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div>
      <label className="block text-sm font-medium mb-2 text-neutral-700">
        {label}
        {required && <span className="text-accent-500 ml-1">*</span>}
      </label>
      <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          placeholder={placeholder}
          className={`w-full px-4 py-2 pr-12 border border-neutral-300 rounded-lg focus-arewa ${className}`}
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-500 hover:text-neutral-700 transition-colors"
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
      {children}
    </div>
  )
}

export default PasswordField