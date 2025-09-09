import React, { ReactNode } from 'react'

interface ModernCardProps {
  children: ReactNode
  title?: string
  subtitle?: string
  icon?: ReactNode
  className?: string
  style?: React.CSSProperties
  collapsible?: boolean
  defaultCollapsed?: boolean
}

export const ModernCard: React.FC<ModernCardProps> = ({
  children,
  title,
  subtitle,
  icon,
  className = '',
  style = {},
  collapsible = false,
  defaultCollapsed = false,
}) => {
  const [isCollapsed, setIsCollapsed] = React.useState(defaultCollapsed)

  return (
    <div
      className={`modern-card ${className}`}
      style={{
        background: 'rgba(30, 41, 59, 0.6)',
        border: '1px solid rgba(59, 130, 246, 0.15)',
        borderRadius: '12px',
        padding: '16px',
        marginBottom: '16px',
        backdropFilter: 'blur(10px)',
        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)',
        transition: 'all 0.3s ease',
        ...style,
      }}
    >
      {(title || icon) && (
        <div
          className="card-header"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: isCollapsed ? '0' : '16px',
            cursor: collapsible ? 'pointer' : 'default',
          }}
          onClick={() => collapsible && setIsCollapsed(!isCollapsed)}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {icon && (
              <div style={{ 
                color: '#3b82f6',
                fontSize: '18px',
                display: 'flex',
                alignItems: 'center'
              }}>
                {icon}
              </div>
            )}
            <div>
              {title && (
                <h3 style={{
                  margin: '0',
                  fontSize: '16px',
                  fontWeight: '600',
                  color: 'rgba(255, 255, 255, 0.9)',
                  lineHeight: '1.4',
                }}>
                  {title}
                </h3>
              )}
              {subtitle && (
                <p style={{
                  margin: '4px 0 0 0',
                  fontSize: '12px',
                  color: 'rgba(255, 255, 255, 0.6)',
                  lineHeight: '1.3',
                }}>
                  {subtitle}
                </p>
              )}
            </div>
          </div>
          {collapsible && (
            <div style={{
              color: 'rgba(255, 255, 255, 0.6)',
              transition: 'transform 0.3s ease',
              transform: isCollapsed ? 'rotate(0deg)' : 'rotate(180deg)',
            }}>
              ▼
            </div>
          )}
        </div>
      )}
      <div
        style={{
          overflow: 'hidden',
          transition: 'all 0.3s ease',
          maxHeight: isCollapsed ? '0' : '1000px',
          opacity: isCollapsed ? '0' : '1',
        }}
      >
        {children}
      </div>
    </div>
  )
}

export default ModernCard
