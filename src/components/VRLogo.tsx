import React from 'react'

interface VRLogoProps {
  size?: number
  animated?: boolean
  className?: string
  style?: React.CSSProperties
}

export const VRLogo: React.FC<VRLogoProps> = ({ 
  size = 40, 
  animated = true, 
  className = '', 
  style = {} 
}) => {
  return (
    <div 
      className={`vr-logo ${className}`}
      style={{
        width: size,
        height: size,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          filter: 'drop-shadow(0 0 8px rgba(59, 130, 246, 0.4))'
        }}
      >
        {/* 外层光环 - 旋转动画 */}
        <circle
          cx="50"
          cy="50"
          r="45"
          stroke="url(#gradient1)"
          strokeWidth="1"
          fill="none"
          opacity="0.6"
          className={animated ? "rotating-ring" : ""}
        />
        
        {/* 中层光环 - 反向旋转 */}
        <circle
          cx="50"
          cy="50"
          r="35"
          stroke="url(#gradient2)"
          strokeWidth="0.8"
          fill="none"
          opacity="0.8"
          className={animated ? "rotating-ring-reverse" : ""}
        />
        
        {/* VR 眼镜主体 */}
        <g className={animated ? "vr-goggles" : ""}>
          {/* 左镜片 */}
          <ellipse
            cx="35"
            cy="50"
            rx="12"
            ry="8"
            fill="rgba(59, 130, 246, 0.1)"
            stroke="url(#gradient3)"
            strokeWidth="1.5"
          />
          
          {/* 右镜片 */}
          <ellipse
            cx="65"
            cy="50"
            rx="12"
            ry="8"
            fill="rgba(59, 130, 246, 0.1)"
            stroke="url(#gradient3)"
            strokeWidth="1.5"
          />
          
          {/* 连接桥 */}
          <rect
            x="47"
            y="48"
            width="6"
            height="4"
            rx="2"
            fill="url(#gradient4)"
          />
          
          {/* 左镜框 */}
          <path
            d="M20 50 Q25 35 35 50 Q25 65 20 50 Z"
            fill="none"
            stroke="url(#gradient5)"
            strokeWidth="2"
          />
          
          {/* 右镜框 */}
          <path
            d="M80 50 Q75 35 65 50 Q75 65 80 50 Z"
            fill="none"
            stroke="url(#gradient5)"
            strokeWidth="2"
          />
          
          {/* 左镜腿 */}
          <path
            d="M20 50 L10 45 L8 50 L10 55 Z"
            fill="url(#gradient6)"
            stroke="url(#gradient7)"
            strokeWidth="1"
          />
          
          {/* 右镜腿 */}
          <path
            d="M80 50 L90 45 L92 50 L90 55 Z"
            fill="url(#gradient6)"
            stroke="url(#gradient7)"
            strokeWidth="1"
          />
        </g>
        
        {/* 中心发光点 */}
        <circle
          cx="50"
          cy="50"
          r="3"
          fill="url(#gradient8)"
          className={animated ? "pulsing-core" : ""}
        />
        
        {/* 数据流粒子 */}
        {animated && (
          <>
            {/* 粒子1 */}
            <circle
              cx="20"
              cy="30"
              r="1"
              fill="#3b82f6"
              className="floating-particle particle-1"
            />
            {/* 粒子2 */}
            <circle
              cx="80"
              cy="25"
              r="1.5"
              fill="#60a5fa"
              className="floating-particle particle-2"
            />
            {/* 粒子3 */}
            <circle
              cx="15"
              cy="70"
              r="1"
              fill="#93c5fd"
              className="floating-particle particle-3"
            />
            {/* 粒子4 */}
            <circle
              cx="85"
              cy="75"
              r="1.2"
              fill="#3b82f6"
              className="floating-particle particle-4"
            />
          </>
        )}
        
        {/* 渐变定义 */}
        <defs>
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#60a5fa" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.8" />
          </linearGradient>
          
          <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.6" />
          </linearGradient>
          
          <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </linearGradient>
          
          <linearGradient id="gradient4" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
          
          <linearGradient id="gradient5" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1d4ed8" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
          
          <linearGradient id="gradient6" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.6" />
          </linearGradient>
          
          <linearGradient id="gradient7" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
          
          <radialGradient id="gradient8" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#60a5fa" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.6" />
          </radialGradient>
        </defs>
      </svg>
      
    </div>
  )
}

export default VRLogo
