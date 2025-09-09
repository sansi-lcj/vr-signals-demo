import React, { useRef } from 'react'
import { RealseeVRSignalsClient } from '@realsee/vr-signals'
import ModernPanel from './ModernPanel'
import ModernButton from './ModernButton'
import ModernCard from './ModernCard'
import StatusIndicator from './StatusIndicator'
import TagList from './TagList'
import VRLogo from './VRLogo'

const LightningIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M7 2V13H10V22L17 10H13L17 2H7Z"/>
  </svg>
)

const TagIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M21.41 11.58L12.41 2.58C12.05 2.22 11.55 2 11 2H4C2.89 2 2 2.89 2 4V11C2 11.55 2.22 12.05 2.59 12.41L11.59 21.41C11.95 21.78 12.45 22 13 22C13.55 22 14.05 21.78 14.41 21.41L21.41 14.41C21.78 14.05 22 13.55 22 13C22 12.45 21.78 11.95 21.41 11.58ZM5.5 7C4.67 7 4 6.33 4 5.5C4 4.67 4.67 4 5.5 4C6.33 4 7 4.67 7 5.5C7 6.33 6.33 7 5.5 7Z"/>
  </svg>
)

const VideoIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17 10.5V7C17 6.45 16.55 6 16 6H4C3.45 6 3 6.45 3 7V17C3 17.55 3.45 18 4 18H16C16.55 18 17 17.55 17 17V13.5L21 17.5V6.5L17 10.5Z"/>
  </svg>
)

const BulbIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2A7 7 0 0 1 19 9C19 11.38 17.81 13.47 16 14.74V17A1 1 0 0 1 15 18H9A1 1 0 0 1 8 17V14.74C6.19 13.47 5 11.38 5 9A7 7 0 0 1 12 2M9 21V20H15V21A1 1 0 0 1 14 22H10A1 1 0 0 1 9 21M12 4A5 5 0 0 0 7 9C7 11.05 8.23 12.81 10 13.58V16H14V13.58C15.77 12.81 17 11.05 17 9A5 5 0 0 0 12 4Z"/>
  </svg>
)

const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z"/>
  </svg>
)

const FullscreenIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M7 14H5V19H10V17H7V14ZM5 10H7V7H10V5H5V10ZM17 17H14V19H19V14H17V17ZM14 5V7H17V10H19V5H14Z"/>
  </svg>
)

const ReloadIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.65 6.35C16.2 4.9 14.21 4 12 4A8 8 0 0 0 4 12A8 8 0 0 0 12 20C15.73 20 18.84 17.45 19.73 14H17.65C16.83 16.33 14.61 18 12 18A6 6 0 0 1 6 12A6 6 0 0 1 12 6C13.66 6 15.14 6.69 16.22 7.78L13 11H20V4L17.65 6.35Z"/>
  </svg>
)

// 定义事件类型
interface VREvent {
  type?: string
  data?: unknown
  [key: string]: unknown
}

// 定义标签数据类型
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



// 定义监控数据类型
interface MonitorData {
  id: number
  name: string
  type: string
  position: string[]
  media_data: Array<{
    videoSrc: string
    type: string
    name?: string
    originalVideoSrc?: string
    platform?: string
    src?: string
    thumbnail?: string
    trans_status?: number
  }>
  extra_data?: {
    adjustment?: {
      distance: number
      fov: number
    }
  }
  content_data?: unknown
  five_state?: unknown
  model_config?: unknown
  stick_type?: string
}

interface ControlPanelProps {
  vrSignalsClient: RealseeVRSignalsClient | null
  connectionStatus: 'disconnected' | 'connecting' | 'connected' | 'reconnecting' | 'error'
  event: VREvent | null
  tagData: TagData | null
  isLoadingTags: boolean
  showTagPanel: boolean
  setShowTagPanel: (show: boolean) => void
  monitorData: MonitorData[] | null
  isLoadingMonitors: boolean
  showMonitorPanel: boolean
  setShowMonitorPanel: (show: boolean) => void
  openingMonitorId: string | null
  closingMonitorId: string | null
  onGetVRTagList: () => void
  onGetVRMonitorList: () => void
  onTagClick: (id: string | number) => void
  onOpenMonitor: (monitorId: string) => void
  onCloseMonitor: (monitorId: string) => void
  onReconnect: () => void
  onToggleFullscreen: () => void
  onClose: () => void
  isDragging: boolean
  panelPosition: { x: number; y: number }
  onMouseDown: (e: React.MouseEvent) => void
  onTouchStart: (e: React.TouchEvent) => void
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  vrSignalsClient,
  connectionStatus,
  event,
  tagData,
  isLoadingTags,
  showTagPanel,
  setShowTagPanel,
  monitorData,
  isLoadingMonitors,
  showMonitorPanel,
  setShowMonitorPanel,
  openingMonitorId,
  closingMonitorId,
  onGetVRTagList,
  onGetVRMonitorList,
  onTagClick,
  onOpenMonitor,
  onCloseMonitor,
  onReconnect,
  onToggleFullscreen,
  onClose,
  isDragging,
  panelPosition,
  onMouseDown,
  onTouchStart,
}) => {
  const panelRef = useRef<HTMLDivElement>(null)

  return (
    <div
      ref={panelRef}
      className={`control-panel ${isDragging ? 'dragging' : ''}`}
      style={{
        position: 'fixed',
        width: '400px',
        maxHeight: '85vh',
        left: `${panelPosition.x}px`,
        top: `${panelPosition.y}px`,
        cursor: isDragging ? 'grabbing' : 'default',
        zIndex: 1000,
      }}
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
    >
      <ModernPanel>
        {/* 面板头部 */}
        <div
          className="panel-header"
          style={{
            padding: '20px',
            borderBottom: '1px solid rgba(59, 130, 246, 0.2)',
            cursor: 'grab',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <VRLogo size={40} animated={true} />
            <div>
              <h2 style={{
                margin: '0',
                fontSize: '18px',
                fontWeight: '600',
                color: 'rgba(255, 255, 255, 0.9)',
                lineHeight: '1.2',
              }}>
                VR Control Panel
              </h2>
              <StatusIndicator status={connectionStatus} size="small" />
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '8px' }}>
            {connectionStatus === 'error' && (
              <ModernButton
                variant="danger"
                size="small"
                icon={<ReloadIcon />}
                onClick={onReconnect}
                style={{ minWidth: '32px', padding: '6px' }}
                title="Reconnect"
              />
            )}
            <ModernButton
              variant="ghost"
              size="small"
              icon={<FullscreenIcon />}
              onClick={onToggleFullscreen}
              style={{ minWidth: '32px', padding: '6px' }}
              title="Fullscreen"
            />
            <ModernButton
              variant="ghost"
              size="small"
              icon={<CloseIcon />}
              onClick={onClose}
              style={{ minWidth: '32px', padding: '6px' }}
              title="Close"
            />
          </div>
        </div>

        {/* Panel content */}
        <div style={{
          padding: '20px',
          maxHeight: 'calc(85vh - 100px)',
          overflowY: 'auto',
          overflowX: 'hidden',
        }}>
          {/* Quick actions */}
          <ModernCard
            title="Quick Actions"
            subtitle="VR Data Retrieval & Control"
            icon={<LightningIcon />}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <ModernButton
                variant="primary"
                icon={<TagIcon />}
                onClick={onGetVRTagList}
                loading={isLoadingTags}
                style={{ width: '100%' }}
              >
                Get Tag List
              </ModernButton>
              <ModernButton
                variant="secondary"
                icon={<VideoIcon />}
                onClick={onGetVRMonitorList}
                loading={isLoadingMonitors}
                style={{ width: '100%' }}
              >
                Get Monitor List
              </ModernButton>
            </div>
          </ModernCard>

          {/* Event monitoring */}
          <ModernCard
            title="Event Monitoring"
            subtitle="Real-time VR Event Stream"
            icon={<BulbIcon />}
            collapsible
          >
            {event ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '8px 12px',
                  background: 'rgba(59, 130, 246, 0.1)',
                  borderRadius: '8px',
                  border: '1px solid rgba(59, 130, 246, 0.2)',
                }}>
                  <span style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.9)' }}>
                    Latest Event
                  </span>
                  <span style={{
                    padding: '4px 8px',
                    background: 'rgba(59, 130, 246, 0.2)',
                    borderRadius: '4px',
                    fontSize: '12px',
                    color: '#3b82f6',
                    fontWeight: '500',
                  }}>
                    {event.type || 'Unknown Type'}
                  </span>
                </div>
                
                <div style={{
                  background: 'rgba(0, 0, 0, 0.2)',
                  padding: '12px',
                  borderRadius: '8px',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  maxHeight: '200px',
                  overflow: 'auto',
                }}>
                  <pre style={{
                    margin: '0',
                    fontSize: '12px',
                    color: 'rgba(255, 255, 255, 0.8)',
                    lineHeight: '1.4',
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                  }}>
                    {JSON.stringify(event, null, 2)}
                  </pre>
                </div>
              </div>
            ) : (
              <div style={{
                textAlign: 'center',
                padding: '32px 16px',
                color: 'rgba(255, 255, 255, 0.6)',
              }}>
                <BulbIcon />
                <p style={{ margin: '12px 0 0 0', fontSize: '14px' }}>No Events</p>
                <p style={{ margin: '4px 0 0 0', fontSize: '12px' }}>Waiting for VR events...</p>
              </div>
            )}
          </ModernCard>

          {/* Tag panel */}
          {showTagPanel && (
            <ModernCard
              title="Tag Panel"
              subtitle={`${tagData?.tagList?.length || 0} tags`}
              icon={<TagIcon />}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.8)' }}>
                  Tag List
                </span>
                <ModernButton
                  variant="ghost"
                  size="small"
                  onClick={() => setShowTagPanel(false)}
                  style={{ fontSize: '12px' }}
                >
                  Close
                </ModernButton>
              </div>
              <TagList tagData={tagData} loading={isLoadingTags} onTagClick={onTagClick} />
            </ModernCard>
          )}

          {/* Monitor panel */}
          {showMonitorPanel && (
            <ModernCard
              title="Monitor Panel"
              subtitle={`${monitorData?.length || 0} monitors`}
              icon={<VideoIcon />}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.8)' }}>
                  Monitor List
                </span>
                <ModernButton
                  variant="ghost"
                  size="small"
                  onClick={() => setShowMonitorPanel(false)}
                  style={{ fontSize: '12px' }}
                >
                  Close
                </ModernButton>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {isLoadingMonitors ? (
                  <div style={{ textAlign: 'center', padding: '20px', color: 'rgba(255, 255, 255, 0.6)' }}>
                    Loading monitor list...
                  </div>
                ) : monitorData && Array.isArray(monitorData) ? (
                  monitorData.map((monitor: MonitorData, index: number) => (
                    <div
                      key={monitor.id || index}
                      style={{
                        background: 'rgba(30, 41, 59, 0.4)',
                        border: '1px solid rgba(59, 130, 246, 0.15)',
                        borderRadius: '8px',
                        padding: '12px',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{ fontSize: '14px', fontWeight: '500', color: 'rgba(255, 255, 255, 0.9)' }}>
                          {monitor.name || `Monitor ${index + 1}`}
                        </span>
                        <span style={{
                          padding: '2px 6px',
                          background: 'rgba(59, 130, 246, 0.2)',
                          borderRadius: '4px',
                          fontSize: '11px',
                          color: '#3b82f6',
                        }}>
                          {monitor.type || 'Monitoring'}
                        </span>
                      </div>
                      
                      {monitor.media_data && monitor.media_data.length > 0 && (
                        <div style={{ marginBottom: '8px' }}>
                          <span style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.6)' }}>Video Source:</span>
                          {monitor.media_data.map((media, mediaIndex: number) => (
                            <div key={mediaIndex} style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.7)' }}>
                              {media.videoSrc ? (
                                <a
                                  href={media.videoSrc}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  style={{ color: '#3b82f6', textDecoration: 'none' }}
                                >
                                  View Video
                                </a>
                              ) : (
                                <span>No video source</span>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                      
                      {monitor.position && (
                        <div style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.5)', marginBottom: '8px' }}>
                          Position: [{monitor.position.join(', ')}]
                        </div>
                      )}
                      
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <ModernButton
                          size="small"
                          variant="primary"
                          onClick={() => onOpenMonitor(monitor.id.toString())}
                          loading={openingMonitorId === monitor.id.toString()}
                          disabled={openingMonitorId === monitor.id.toString() || closingMonitorId === monitor.id.toString()}
                          style={{ flex: 1 }}
                        >
                          {openingMonitorId === monitor.id.toString() ? 'Opening...' : 'Open Monitor'}
                        </ModernButton>
                        <ModernButton
                          size="small"
                          variant="secondary"
                          onClick={() => onCloseMonitor(monitor.id.toString())}
                          loading={closingMonitorId === monitor.id.toString()}
                          disabled={closingMonitorId === monitor.id.toString() || openingMonitorId === monitor.id.toString()}
                          style={{ flex: 1 }}
                        >
                          {closingMonitorId === monitor.id.toString() ? 'Closing...' : 'Close Monitor'}
                        </ModernButton>
                      </div>
                    </div>
                  ))
                ) : (
                  <div style={{ textAlign: 'center', padding: '20px', color: 'rgba(255, 255, 255, 0.6)' }}>
                    No monitor data
                  </div>
                )}
              </div>
            </ModernCard>
          )}

          {/* Debug info */}
          <ModernCard
            title="Debug Info"
            subtitle="Connection Status & System Info"
            collapsible
            defaultCollapsed
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Connection Status:</span>
                <StatusIndicator status={connectionStatus} size="small" showText={false} />
              </div>
              
              {vrSignalsClient && (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Is Connected:</span>
                    <span style={{ color: connectionStatus === 'connected' ? '#10b981' : '#ef4444' }}>
                      {connectionStatus === 'connected' ? 'Yes' : 'No'}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Is Connecting:</span>
                    <span style={{ color: connectionStatus === 'connecting' || connectionStatus === 'reconnecting' ? '#3b82f6' : 'rgba(255, 255, 255, 0.5)' }}>
                      {connectionStatus === 'connecting' || connectionStatus === 'reconnecting' ? 'Yes' : 'No'}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Has Error:</span>
                    <span style={{ color: connectionStatus === 'error' ? '#ef4444' : '#10b981' }}>
                      {connectionStatus === 'error' ? 'Yes' : 'No'}
                    </span>
                  </div>
                </>
              )}
              
              <div style={{
                marginTop: '12px',
                paddingTop: '12px',
                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
              }}>
                <p style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.6)', margin: '0 0 8px 0' }}>
                  Tips: If events are not showing, please check:
                </p>
                <ul style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.5)', margin: '0', paddingLeft: '16px' }}>
                  <li>Is VR application running</li>
                  <li>Is network connection normal</li>
                  <li>Are there any errors in browser console</li>
                  <li>Use test buttons to verify event system</li>
                </ul>
              </div>
            </div>
          </ModernCard>
        </div>
      </ModernPanel>
    </div>
  )
}

export default ControlPanel
