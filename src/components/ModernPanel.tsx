import React, { ReactNode } from 'react'

interface ModernPanelProps {
  children: ReactNode
  className?: string
  style?: React.CSSProperties
}

export const ModernPanel: React.FC<ModernPanelProps> = ({ children, className = '', style = {} }) => {
  return (
    <div
      className={`modern-panel ${className}`}
      style={{
        background: 'rgba(15, 23, 42, 0.8)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(59, 130, 246, 0.2)',
        borderRadius: '16px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(59, 130, 246, 0.1)',
        ...style,
      }}
    >
      {children}
    </div>
  )
}

export default ModernPanel
