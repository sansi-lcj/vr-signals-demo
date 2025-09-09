import React from 'react'

interface ModernButtonProps {
  children?: React.ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  size?: 'small' | 'medium' | 'large'
  loading?: boolean
  disabled?: boolean
  icon?: React.ReactNode
  className?: string
  style?: React.CSSProperties
  title?: string
}

export const ModernButton: React.FC<ModernButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  icon,
  className = '',
  style = {},
  title,
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
          border: '1px solid rgba(59, 130, 246, 0.3)',
          color: 'white',
          boxShadow: '0 4px 16px rgba(59, 130, 246, 0.3)',
        }
      case 'secondary':
        return {
          background: 'rgba(59, 130, 246, 0.1)',
          border: '1px solid rgba(59, 130, 246, 0.3)',
          color: '#3b82f6',
        }
      case 'danger':
        return {
          background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          color: 'white',
          boxShadow: '0 4px 16px rgba(239, 68, 68, 0.3)',
        }
      case 'ghost':
        return {
          background: 'transparent',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          color: 'rgba(255, 255, 255, 0.8)',
        }
      default:
        return {}
    }
  }

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return { padding: '6px 12px', fontSize: '12px', borderRadius: '6px' }
      case 'large':
        return { padding: '12px 24px', fontSize: '16px', borderRadius: '12px' }
      default:
        return { padding: '8px 16px', fontSize: '14px', borderRadius: '8px' }
    }
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`modern-button ${className}`}
      title={title}
      style={{
        ...getVariantStyles(),
        ...getSizeStyles(),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        cursor: disabled || loading ? 'not-allowed' : 'pointer',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        fontFamily: 'inherit',
        fontWeight: '500',
        outline: 'none',
        position: 'relative',
        overflow: 'hidden',
        ...style,
      }}
      onMouseEnter={(e) => {
        if (!disabled && !loading) {
          e.currentTarget.style.transform = 'translateY(-2px)'
          e.currentTarget.style.boxShadow = variant === 'primary' 
            ? '0 8px 24px rgba(59, 130, 246, 0.4)' 
            : variant === 'danger'
            ? '0 8px 24px rgba(239, 68, 68, 0.4)'
            : '0 8px 24px rgba(0, 0, 0, 0.2)'
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = getVariantStyles().boxShadow || 'none'
      }}
    >
      {loading && (
        <div className="loading-spinner" style={{
          width: '16px',
          height: '16px',
          border: '2px solid transparent',
          borderTop: '2px solid currentColor',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
        }} />
      )}
      {icon && !loading && icon}
      {children}
    </button>
  )
}

export default ModernButton
