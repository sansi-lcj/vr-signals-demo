import React, { createContext, useContext, useState, useCallback, useEffect, useMemo, ReactNode } from 'react'

// 消息类型
type MessageType = 'success' | 'error' | 'warning' | 'info' | 'loading'

// 消息接口
interface Message {
  id: string
  type: MessageType
  content: string
  duration?: number
  loading?: boolean
}

// Context 接口
interface MessageContextType {
  messages: Message[]
  showMessage: (type: MessageType, content: string, duration?: number) => string
  hideMessage: (id: string) => void
  destroy: () => void
}

// 创建 Context
const MessageContext = createContext<MessageContextType | undefined>(undefined)

// Provider 组件
export const MessageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [messages, setMessages] = useState<Message[]>([])

  const hideMessage = useCallback((id: string) => {
    setMessages(prev => prev.filter(msg => msg.id !== id))
  }, [])

  const showMessage = useCallback((type: MessageType, content: string, duration = 3000): string => {
    const id = Math.random().toString(36).substr(2, 9)
    const message: Message = {
      id,
      type,
      content,
      duration: type === 'loading' ? 0 : duration,
      loading: type === 'loading'
    }

    setMessages(prev => [...prev, message])

    // 自动隐藏消息（除了 loading 类型）
    if (type !== 'loading' && duration > 0) {
      setTimeout(() => {
        hideMessage(id)
      }, duration)
    }

    return id
  }, [hideMessage])

  const destroy = useCallback(() => {
    setMessages([])
  }, [])

  const contextValue = useMemo(() => ({ messages, showMessage, hideMessage, destroy }), [messages, showMessage, hideMessage, destroy])
  
  // 设置全局消息管理器的上下文
  useEffect(() => {
    messageManager.setContext(contextValue)
  }, [contextValue])

  return (
    <MessageContext.Provider value={contextValue}>
      {children}
      <MessageContainer messages={messages} onHide={hideMessage} />
    </MessageContext.Provider>
  )
}

// 消息容器组件
const MessageContainer: React.FC<{ messages: Message[], onHide: (id: string) => void }> = ({ messages, onHide }) => {
  if (messages.length === 0) return null

  return (
    <div style={{
      position: 'fixed',
      top: '20px',
      right: '20px',
      zIndex: 10000,
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      maxWidth: '400px',
    }}>
      {messages.map(message => (
        <MessageItem key={message.id} message={message} onHide={onHide} />
      ))}
    </div>
  )
}

// 单个消息组件
const MessageItem: React.FC<{ message: Message, onHide: (id: string) => void }> = ({ message, onHide }) => {
  const getMessageStyles = () => {
    const baseStyles = {
      padding: '12px 16px',
      borderRadius: '8px',
      border: '1px solid',
      backdropFilter: 'blur(10px)',
      boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      fontSize: '14px',
      fontWeight: '500',
      animation: 'slideInRight 0.3s ease-out',
      maxWidth: '100%',
      wordBreak: 'break-word' as const,
    }

    switch (message.type) {
      case 'success':
        return {
          ...baseStyles,
          background: 'rgba(16, 185, 129, 0.1)',
          borderColor: 'rgba(16, 185, 129, 0.3)',
          color: '#10b981',
        }
      case 'error':
        return {
          ...baseStyles,
          background: 'rgba(239, 68, 68, 0.1)',
          borderColor: 'rgba(239, 68, 68, 0.3)',
          color: '#ef4444',
        }
      case 'warning':
        return {
          ...baseStyles,
          background: 'rgba(245, 158, 11, 0.1)',
          borderColor: 'rgba(245, 158, 11, 0.3)',
          color: '#f59e0b',
        }
      case 'info':
        return {
          ...baseStyles,
          background: 'rgba(59, 130, 246, 0.1)',
          borderColor: 'rgba(59, 130, 246, 0.3)',
          color: '#3b82f6',
        }
      case 'loading':
        return {
          ...baseStyles,
          background: 'rgba(107, 114, 128, 0.1)',
          borderColor: 'rgba(107, 114, 128, 0.3)',
          color: '#6b7280',
        }
      default:
        return baseStyles
    }
  }

  const getIcon = () => {
    switch (message.type) {
      case 'success':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
          </svg>
        )
      case 'error':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
          </svg>
        )
      case 'warning':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
          </svg>
        )
      case 'info':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
          </svg>
        )
      case 'loading':
        return (
          <div style={{
            width: '16px',
            height: '16px',
            border: '2px solid transparent',
            borderTop: '2px solid currentColor',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
          }} />
        )
      default:
        return null
    }
  }

  return (
    <div style={getMessageStyles()}>
      {getIcon()}
      <span style={{ flex: 1 }}>{message.content}</span>
      {message.type !== 'loading' && (
        <button
          onClick={() => onHide(message.id)}
          style={{
            background: 'none',
            border: 'none',
            color: 'inherit',
            cursor: 'pointer',
            padding: '0',
            display: 'flex',
            alignItems: 'center',
            opacity: 0.7,
            transition: 'opacity 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = '1'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = '0.7'
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
          </svg>
        </button>
      )}
    </div>
  )
}

// Hook 用于使用消息系统
export const useMessage = () => {
  const context = useContext(MessageContext)
  if (!context) {
    throw new Error('useMessage must be used within a MessageProvider')
  }
  return context
}

// 全局消息管理器
class MessageManager {
  private context: MessageContextType | null = null

  setContext(context: MessageContextType) {
    this.context = context
  }

  success(content: string, duration?: number) {
    return this.context?.showMessage('success', content, duration)
  }

  error(content: string, duration?: number) {
    return this.context?.showMessage('error', content, duration)
  }

  warning(content: string, duration?: number) {
    return this.context?.showMessage('warning', content, duration)
  }

  info(content: string, duration?: number) {
    return this.context?.showMessage('info', content, duration)
  }

  loading(content: string, duration?: number) {
    return this.context?.showMessage('loading', content, duration)
  }

  destroy() {
    this.context?.destroy()
  }
}

// 创建全局实例
const messageManager = new MessageManager()

// 兼容 antd message API 的封装
export const message = {
  success: (content: string, duration?: number) => messageManager.success(content, duration),
  error: (content: string, duration?: number) => messageManager.error(content, duration),
  warning: (content: string, duration?: number) => messageManager.warning(content, duration),
  info: (content: string, duration?: number) => messageManager.info(content, duration),
  loading: (content: string, duration?: number) => messageManager.loading(content, duration),
  destroy: () => messageManager.destroy()
}

export default MessageProvider
