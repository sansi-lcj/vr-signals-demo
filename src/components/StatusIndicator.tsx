import React from 'react'

interface StatusIndicatorProps {
  status: 'connected' | 'connecting' | 'disconnected' | 'error' | 'reconnecting'
  size?: 'small' | 'medium' | 'large'
  showText?: boolean
  className?: string
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  status,
  size = 'medium',
  showText = true,
  className = '',
}) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'connected':
        return {
          color: '#10b981',
          bgColor: 'rgba(16, 185, 129, 0.1)',
          text: 'Connected',
          pulse: false,
        }
      case 'connecting':
        return {
          color: '#3b82f6',
          bgColor: 'rgba(59, 130, 246, 0.1)',
          text: 'Connecting',
          pulse: true,
        }
      case 'reconnecting':
        return {
          color: '#f59e0b',
          bgColor: 'rgba(245, 158, 11, 0.1)',
          text: 'Reconnecting',
          pulse: true,
        }
      case 'error':
        return {
          color: '#ef4444',
          bgColor: 'rgba(239, 68, 68, 0.1)',
          text: 'Error',
          pulse: false,
        }
      default:
        return {
          color: '#6b7280',
          bgColor: 'rgba(107, 114, 128, 0.1)',
          text: 'Disconnected',
          pulse: false,
        }
    }
  }

  const getSizeConfig = () => {
    switch (size) {
      case 'small':
        return { dotSize: '8px', fontSize: '12px' }
      case 'large':
        return { dotSize: '16px', fontSize: '16px' }
      default:
        return { dotSize: '12px', fontSize: '14px' }
    }
  }

  const config = getStatusConfig()
  const sizeConfig = getSizeConfig()

  return (
    <div
      className={`status-indicator ${className}`}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
      }}
    >
      <div
        style={{
          width: sizeConfig.dotSize,
          height: sizeConfig.dotSize,
          borderRadius: '50%',
          backgroundColor: config.color,
          boxShadow: `0 0 0 4px ${config.bgColor}`,
          animation: config.pulse ? 'pulse 2s infinite' : 'none',
        }}
      />
      {showText && (
        <span
          style={{
            fontSize: sizeConfig.fontSize,
            color: 'rgba(255, 255, 255, 0.9)',
            fontWeight: '500',
          }}
        >
          {config.text}
        </span>
      )}
    </div>
  )
}

export default StatusIndicator
