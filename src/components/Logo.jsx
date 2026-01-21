import { Link } from 'react-router-dom'

const Logo = ({ 
  size = 'medium', 
  showText = true, 
  linkTo = '/', 
  className = '',
  textColor = 'text-neutral-800'
}) => {
  const sizeClasses = {
    small: 'h-8 w-8',
    medium: 'h-12 w-12',
    large: 'h-16 w-16',
    xlarge: 'h-20 w-20'
  }

  const textSizeClasses = {
    small: 'text-lg',
    medium: 'text-xl',
    large: 'text-2xl',
    xlarge: 'text-3xl'
  }

  const LogoContent = () => (
    <div className={`flex items-center space-x-3 ${className}`}>
      <img 
        src="/logo.JPG" 
        alt="AREWA Trading Academy" 
        className={`${sizeClasses[size]} object-contain`}
      />
      {showText && (
        <div className="flex flex-col">
          <span className={`font-bold ${textSizeClasses[size]} ${textColor} leading-tight`}>
            AREWA
          </span>
          <span className={`text-xs ${textColor} opacity-75 -mt-1`}>
            TRADING ACADEMY
          </span>
        </div>
      )}
    </div>
  )

  if (linkTo) {
    return (
      <Link to={linkTo} className="hover:opacity-80 transition-opacity">
        <LogoContent />
      </Link>
    )
  }

  return <LogoContent />
}

export default Logo