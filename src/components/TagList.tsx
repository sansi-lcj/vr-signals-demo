import React, { useState } from 'react'
import ModernButton from './ModernButton'

// Import TagData type
interface TagData {
  tagList?: Array<{
    id: string | number
    title?: string
    description?: string
    contentType?: string
    data?: {
      title?: string
      description?: string
    }
  }>
  [key: string]: unknown
}

// Icon components
const TagIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M21.41 11.58L12.41 2.58C12.05 2.22 11.55 2 11 2H4C2.89 2 2 2.89 2 4V11C2 11.55 2.22 12.05 2.59 12.41L11.59 21.41C11.95 21.78 12.45 22 13 22C13.55 22 14.05 21.78 14.41 21.41L21.41 14.41C21.78 14.05 22 13.55 22 13C22 12.45 21.78 11.95 21.41 11.58ZM5.5 7C4.67 7 4 6.33 4 5.5C4 4.67 4.67 4 5.5 4C6.33 4 7 4.67 7 5.5C7 6.33 6.33 7 5.5 7Z"/>
  </svg>
)

const LoadingIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 12a9 9 0 11-6.219-8.56"/>
  </svg>
)

const EmptyIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
    <path d="M9 12l2 2 4-4"/>
    <path d="M21 12c-1 0-2-1-2-2s1-2 2-2 2 1 2 2-1 2-2 2z"/>
    <path d="M3 12c1 0 2-1 2-2s-1-2-2-2-2 1-2 2 1 2 2 2z"/>
    <path d="M12 3c0 1-1 2-2 2s-2-1-2-2 1-2 2-2 2 1 2 2z"/>
    <path d="M12 21c0-1 1-2 2-2s2 1 2 2-1 2-2 2-2-1-2-2z"/>
  </svg>
)





interface TagListProps {
  tagData: TagData | null
  loading?: boolean
  onTagClick?: (id: string | number) => void
}

// 现代化标签组件
const ModernTag: React.FC<{ children: React.ReactNode; color?: string; size?: 'small' | 'medium' }> = ({ 
  children, 
  color = '#3b82f6', 
  size = 'medium' 
}) => {
  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return { padding: '2px 6px', fontSize: '10px', borderRadius: '4px' }
      default:
        return { padding: '4px 8px', fontSize: '12px', borderRadius: '6px' }
    }
  }

  return (
    <span
      style={{
        ...getSizeStyles(),
        background: `${color}20`,
        color: color,
        border: `1px solid ${color}40`,
        fontWeight: '500',
        display: 'inline-block',
        lineHeight: '1',
      }}
    >
      {children}
    </span>
  )
}

// 现代化分页组件
const ModernPagination: React.FC<{
  current: number
  total: number
  pageSize: number
  onChange: (page: number) => void
}> = ({ current, total, pageSize, onChange }) => {
  const totalPages = Math.ceil(total / pageSize)
  const startItem = (current - 1) * pageSize + 1
  const endItem = Math.min(current * pageSize, total)

  if (totalPages <= 1) return null

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px 0',
      borderTop: '1px solid rgba(255, 255, 255, 0.1)',
      marginTop: '16px',
    }}>
      <span style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.6)' }}>
        {startItem}-{endItem} of {total}
      </span>
      
      <div style={{ display: 'flex', gap: '4px' }}>
        <ModernButton
          size="small"
          variant="ghost"
          onClick={() => onChange(current - 1)}
          disabled={current <= 1}
          style={{ minWidth: '32px', padding: '4px' }}
        >
          ‹
        </ModernButton>
        
        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
          const page = i + 1
          return (
            <ModernButton
              key={page}
              size="small"
              variant={page === current ? 'primary' : 'ghost'}
              onClick={() => onChange(page)}
              style={{ minWidth: '32px', padding: '4px' }}
            >
              {page}
            </ModernButton>
          )
        })}
        
        <ModernButton
          size="small"
          variant="ghost"
          onClick={() => onChange(current + 1)}
          disabled={current >= totalPages}
          style={{ minWidth: '32px', padding: '4px' }}
        >
          ›
        </ModernButton>
      </div>
    </div>
  )
}

const TagList: React.FC<TagListProps> = ({ tagData, loading = false, onTagClick }) => {
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 8

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px',
        color: 'rgba(255, 255, 255, 0.6)',
      }}>
        <div style={{
          animation: 'spin 1s linear infinite',
          marginBottom: '16px',
        }}>
          <LoadingIcon />
        </div>
        <span style={{ fontSize: '14px' }}>Loading tags...</span>
      </div>
    )
  }

  if (!tagData || !tagData.tagList || tagData.tagList.length === 0) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px',
        color: 'rgba(255, 255, 255, 0.6)',
      }}>
        <EmptyIcon />
        <span style={{ fontSize: '14px', marginTop: '16px' }}>No tags available</span>
      </div>
    )
  }

  const { tagList } = tagData
  const startIndex = (currentPage - 1) * pageSize
  const endIndex = startIndex + pageSize
  const currentTags = tagList.slice(startIndex, endIndex)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* 头部信息 */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingBottom: '16px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ color: '#3b82f6' }}>
            <TagIcon />
          </div>
          <span style={{
            fontSize: '16px',
            fontWeight: '600',
            color: 'rgba(255, 255, 255, 0.9)',
          }}>
            Tag List
          </span>
        </div>
        <ModernTag color="#3b82f6">
          {tagList.length} tags
        </ModernTag>
      </div>

      {/* Tag list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {currentTags.map((tag) => {
          const tagTitle = tag.title || tag.data?.title || `Tag ${tag.id}`
          const tagType = tag.contentType || 'Unknown'
          return (
                         <div
               key={tag.id}
               style={{
                 background: 'rgba(30, 41, 59, 0.4)',
                 border: '1px solid rgba(59, 130, 246, 0.2)',
                 borderRadius: '12px',
                 padding: '16px',
                 cursor: 'pointer',
                 transition: 'all 0.3s ease',
                 position: 'relative',
                 overflow: 'hidden',
               }}
               onMouseEnter={(e) => {
                 e.currentTarget.style.transform = 'translateY(-2px)'
                 e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(59, 130, 246, 0.4)'
                 e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.4)'
                 // 悬停时显示可点击提示
                 const clickHint = e.currentTarget.querySelector('.click-hint') as HTMLElement
                 if (clickHint) {
                   clickHint.style.opacity = '1'
                   clickHint.style.transform = 'scale(1.1)'
                 }
               }}
               onMouseLeave={(e) => {
                 e.currentTarget.style.transform = 'translateY(0)'
                 e.currentTarget.style.boxShadow = 'none'
                 e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.2)'
                 // 离开时隐藏可点击提示
                 const clickHint = e.currentTarget.querySelector('.click-hint') as HTMLElement
                 if (clickHint) {
                   clickHint.style.opacity = '0.7'
                   clickHint.style.transform = 'scale(1)'
                 }
               }}
               onClick={() => onTagClick?.(tag.id)}
             >
               {/* 可点击提示 */}
               <div 
                 className="click-hint"
                 style={{
                   position: 'absolute',
                   top: '12px',
                   right: '12px',
                   width: '20px',
                   height: '20px',
                   borderRadius: '50%',
                   background: 'rgba(59, 130, 246, 0.1)',
                   border: '1px solid rgba(59, 130, 246, 0.3)',
                   display: 'flex',
                   alignItems: 'center',
                   justifyContent: 'center',
                   fontSize: '12px',
                   color: '#3b82f6',
                   opacity: '0.7',
                   transition: 'all 0.3s ease',
                 }}
               >
                 ›
               </div>
              {/* 头部区域：ID、类型 */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '12px',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <ModernTag color="#10b981" size="small">
                    ID: {tag.id}
                  </ModernTag>
                  <ModernTag color="#f59e0b" size="small">
                    Type: {tagType}
                  </ModernTag>
                </div>
              </div>

                             {/* Title area */}
               <div style={{ marginBottom: '8px' }}>
                 <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                   <h3 style={{
                     margin: '0',
                     fontSize: '16px',
                     fontWeight: '600',
                     color: 'rgba(255, 255, 255, 0.9)',
                     lineHeight: '1.4',
                   }}>
                     {tagTitle}
                   </h3>
                   <span style={{
                     fontSize: '11px',
                     color: 'rgba(59, 130, 246, 0.8)',
                     fontStyle: 'italic',
                     opacity: '0.8',
                   }}>
                     Click to navigate
                   </span>
                 </div>
               </div>
            </div>
          )
        })}
      </div>

      {/* 分页 */}
      <ModernPagination
        current={currentPage}
        total={tagList.length}
        pageSize={pageSize}
        onChange={setCurrentPage}
      />
    </div>
  )
}

export default TagList
