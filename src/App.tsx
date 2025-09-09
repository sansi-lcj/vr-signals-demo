import { useCallback, useEffect, useRef, useState } from 'react'
import { RealseeVRSignalsClient } from '@realsee/vr-signals'
import { message } from './components/MessageSystem'
import ControlPanel from './components/ControlPanel'
import ShowPanelButton from './components/ShowPanelButton'


type ConnectionStatus = 'disconnected' | 'connecting' | 'connected' | 'reconnecting' | 'error'

interface PanelPosition {
  x: number
  y: number
}

// Define event types
interface VREvent {
  type?: string
  data?: unknown
  [key: string]: unknown
}

// Define tag data types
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

// Define monitor data types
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

function App() {
  // 从环境变量读取 VR base URL 和 link code
  const vrBaseUrl = import.meta.env.VITE_VR_BASE_URL || 'http://127.0.0.1:1234'
  const vrLinkCode = import.meta.env.VITE_VR_LINK_CODE || window.location.pathname.substring(1)
  
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [event, setEvent] = useState<VREvent | null>(null)
  const [isControlPanelVisible, setIsControlPanelVisible] = useState(true)
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>('disconnected')
  const [vrSignalsClient, setVrSignalsClient] = useState<RealseeVRSignalsClient | null>(null)
  const vrSignalsClientRef = useRef<RealseeVRSignalsClient | null>(null)

  // Tag related states
  const [tagData, setTagData] = useState<TagData | null>(null)
  const [isLoadingTags, setIsLoadingTags] = useState(false)
  const [showTagPanel, setShowTagPanel] = useState(false)

  // Monitor related states
  const [monitorData, setMonitorData] = useState<MonitorData[] | null>(null)
  const [isLoadingMonitors, setIsLoadingMonitors] = useState(false)
  const [showMonitorPanel, setShowMonitorPanel] = useState(false)
  const [openingMonitorId, setOpeningMonitorId] = useState<string | null>(null)
  const [closingMonitorId, setClosingMonitorId] = useState<string | null>(null)

  // Drag related states
  const [isDragging, setIsDragging] = useState(false)
  const [panelPosition, setPanelPosition] = useState<PanelPosition>({ x: 16, y: 16 })
  const [dragOffset, setDragOffset] = useState<PanelPosition>({ x: 0, y: 0 })

  const initVrSignal = useCallback(() => {
    const iframe = iframeRef.current
    if (!iframe) return

    // 清理旧的 client 实例
    if (vrSignalsClientRef.current) {
      console.log('Disposing old VR Signals Client...')
      vrSignalsClientRef.current.dispose()
    }

    console.log('Initializing VR Signals Client...')
    const vrLinkObject = new URL(vrLinkCode, vrBaseUrl)
    vrLinkObject.searchParams.set('vr-signals', '1')
    const vrLink = vrLinkObject.href
    console.log('VR Link:', vrLink)

    const client = new RealseeVRSignalsClient({
      vrLink,
      element: iframe,
      logLevel: 'INFO',
    })

    console.log('VR Signals Client created successfully:', client)

    vrSignalsClientRef.current = client
    setVrSignalsClient(client)

    // 监听连接状态变化
    client.onConnectionStatusChange((status: string) => {
      console.log('Connection status changed:', status)
      setConnectionStatus(status as ConnectionStatus)
    })

    // 监听 ready 事件
    client.onReady(() => {
      console.log('VR Signals Client is ready!')
      setConnectionStatus('connected')
    })

    // Declare event callbacks
    const onTagClick = (data: unknown) => {
      setEvent(data as VREvent)
      console.log('Received tag click event:', data)
    }

    const onMonitorOpen = (data: unknown) => {
      setEvent(data as VREvent)
      console.log('Received monitor open event:', data)
    }

    const onMonitorClose = (data: unknown) => {
      setEvent(data as VREvent)
      console.log('Received monitor close event:', data)
    }

    // Register event listeners immediately (don't wait for onReady)
    client.on('tag.click', onTagClick)
    client.on('monitor.open', onMonitorOpen)
    client.on('monitor.close', onMonitorClose)

    // Listen to all events (for debugging)
    client.on('stateSynced', (data: unknown) => {
      console.log('Received stateSynced event:', data)
      setEvent({ type: 'stateSynced', data })
    })

    client.on('cameraUpdate', (data: unknown) => {
      console.log('Received cameraUpdate event:', data)
      const eventData = data as VREvent
      console.log('cameraUpdate data structure:', {
        hasState: !!eventData?.state,
        hasPosition: !!eventData?.position,
        hasRotation: !!eventData?.rotation,
        hasUserAction: !!eventData?.userAction,
        fullData: eventData
      })
      setEvent({ type: 'cameraUpdate', data: eventData })
    })

    client.on('overlay.visible', (data: unknown) => {
      console.log('Received overlay.visible event:', data)
      setEvent({ type: 'overlay.visible', data })
    })

    // Listen for action.availability.changed event
    client.on('action.availability.changed', (data: unknown) => {
      console.log('Received action.availability.changed event:', data)
      setEvent({ type: 'action.availability.changed', data })
    })
  }, [vrBaseUrl, vrLinkCode])

  useEffect(() => {
    initVrSignal()
  }, [initVrSignal])

  // 清理函数
  useEffect(() => {
    return () => {
      if (vrSignalsClientRef.current) {
        console.log('Cleaning up VR Signals Client on unmount...')
        vrSignalsClientRef.current.dispose()
      }
    }
  }, [])

  // Drag related functions
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget || (e.target as HTMLElement).closest('.panel-header')) {
      setIsDragging(true)
      const rect = e.currentTarget.getBoundingClientRect()
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      })
    }
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.target === e.currentTarget || (e.target as HTMLElement).closest('.panel-header')) {
      setIsDragging(true)
      const touch = e.touches[0]
      const rect = e.currentTarget.getBoundingClientRect()
      setDragOffset({
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top,
      })
    }
  }

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (isDragging) {
        const newX = e.clientX - dragOffset.x
        const newY = e.clientY - dragOffset.y

        // Boundary check to ensure panel doesn't move completely off screen
        const maxX = window.innerWidth - 400 // 面板宽度
        const maxY = window.innerHeight - 100 // 面板最小高度

        const clampedX = Math.max(0, Math.min(newX, maxX))
        const clampedY = Math.max(0, Math.min(newY, maxY))

        setPanelPosition({ x: clampedX, y: clampedY })
      }
    },
    [isDragging, dragOffset],
  )

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      if (isDragging) {
        e.preventDefault() // Prevent page scrolling
        const touch = e.touches[0]
        const newX = touch.clientX - dragOffset.x
        const newY = touch.clientY - dragOffset.y

        // Boundary check to ensure panel doesn't move completely off screen
        const maxX = window.innerWidth - 400 // 面板宽度
        const maxY = window.innerHeight - 100 // 面板最小高度

        const clampedX = Math.max(0, Math.min(newX, maxX))
        const clampedY = Math.max(0, Math.min(newY, maxY))

        setPanelPosition({ x: clampedX, y: clampedY })
      }
    },
    [isDragging, dragOffset],
  )

  const handleMouseUp = useCallback(() => {
    setIsDragging(false)
  }, [])

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false)
  }, [])

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      document.addEventListener('touchmove', handleTouchMove, { passive: false })
      document.addEventListener('touchend', handleTouchEnd)

      return () => {
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
        document.removeEventListener('touchmove', handleTouchMove)
        document.removeEventListener('touchend', handleTouchEnd)
      }
    }
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove, handleTouchEnd])

  // Get VR tag list
  const handleGetVRTagList = async () => {
    if (!vrSignalsClient) {
      message.error('VR connection not ready')
      return
    }

    try {
      setIsLoadingTags(true)
      message.loading('Getting VR tag list...', 0)

      const result = await vrSignalsClient.send('getVRTagList', undefined)
      message.destroy()

      const tagResult = result as TagData
      if (tagResult && tagResult.tagList && tagResult.tagList.length > 0) {
        setTagData(tagResult)
        setShowTagPanel(true)
        message.success(`VR tag list retrieved successfully! Total ${tagResult.tagList.length} tags`)
        console.log('VR tag list result:', tagResult)
      } else {
        message.warning('VR tag list is empty or format is incorrect')
        console.log('VR tag list result:', result)
        setTagData(null)
        setShowTagPanel(false)
      }
    } catch (error) {
      message.destroy()
      console.error('Failed to get VR tag list:', error)
      message.error('Failed to get VR tag list, please check VR connection status')
      setTagData(null)
      setShowTagPanel(false)
    } finally {
      setIsLoadingTags(false)
    }
  }

  // Get VR monitor list
  const handleGetVRMonitorList = async () => {
    if (!vrSignalsClient) {
      message.error('VR connection not ready')
      return
    }

    try {
      setIsLoadingMonitors(true)
      message.loading('Getting VR monitor list...', 0)

      const result = await vrSignalsClient.send('getVRMonitorList', undefined)
      message.destroy()

      console.log('VR monitor list raw result:', result)

      // Handle different data formats
      let monitorList: MonitorData[] | null = null
      if (result) {
        if (Array.isArray(result)) {
          // If result is an array
          monitorList = result as MonitorData[]
        } else if (typeof result === 'object' && result !== null && 'id' in result && 'name' in result) {
          // If result is a single monitor object
          monitorList = [result as MonitorData]
        } else if (typeof result === 'object') {
          // If result is an object containing monitor list
          const resultObj = result as Record<string, unknown>
          const list = resultObj.list || resultObj.data || resultObj.monitors
          monitorList = Array.isArray(list) ? list as MonitorData[] : null
        }
      }

      if (monitorList && monitorList.length > 0) {
        setMonitorData(monitorList)
        setShowMonitorPanel(true)
        message.success(`VR monitor list retrieved successfully! Total ${monitorList.length} monitors`)
        console.log('Processed monitor list:', monitorList)
      } else {
        message.warning('VR monitor list is empty or format is incorrect')
        console.log('Unable to parse monitor list result:', result)
        setMonitorData(null)
        setShowMonitorPanel(false)
      }
    } catch (error) {
      message.destroy()
      console.error('Failed to get VR monitor list:', error)
      message.error('Failed to get VR monitor list, please check VR connection status')
      setMonitorData(null)
      setShowMonitorPanel(false)
    } finally {
      setIsLoadingMonitors(false)
    }
  }

  // Handle tag navigation events
  const onTagClick = async (id: string | number) => {
    if (!vrSignalsClient) {
      message.error('VR connection not ready')
      return
    }

    await vrSignalsClient.send('tag.lookAt', { id: id.toString() })
  }

  // Handle opening monitor
  const handleOpenMonitor = async (monitorId: string) => {
    if (!vrSignalsClient) {
      message.error('VR connection not ready')
      return
    }

    try {
      setOpeningMonitorId(monitorId)
      message.loading('Opening monitor...', 0)
      await vrSignalsClient.send('monitor.open', { id: monitorId })
      message.destroy()
      message.success('Monitor opened successfully!')
      console.log('Monitor opened successfully:', monitorId)
    } catch (error) {
      message.destroy()
      console.error('Failed to open monitor:', error)
      message.error('Failed to open monitor, please check VR connection status')
    } finally {
      setOpeningMonitorId(null)
    }
  }

  // Handle closing monitor
  const handleCloseMonitor = async (monitorId: string) => {
    if (!vrSignalsClient) {
      message.error('VR connection not ready')
      return
    }

    try {
      setClosingMonitorId(monitorId)
      message.loading('Closing monitor...', 0)
      await vrSignalsClient.send('monitor.close', { id: monitorId })
      message.destroy()
      message.success('Monitor closed successfully!')
      console.log('Monitor closed successfully:', monitorId)
    } catch (error) {
      message.destroy()
      console.error('Failed to close monitor:', error)
      message.error('Failed to close monitor, please check VR connection status')
    } finally {
      setClosingMonitorId(null)
    }
  }

  const handleReconnect = () => {
    if (vrSignalsClient) {
      message.info('Reconnecting...')
      setConnectionStatus('connecting')
    }
  }

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
    } else {
      document.exitFullscreen()
    }
  }

  return (
    <div className="w-full h-full relative bg-black">
      
      {/* VR fullscreen iframe */}
      <iframe ref={iframeRef} className="w-full h-full border-0" style={{ zIndex: 1 }} />

      {/* Modern control panel */}
      {isControlPanelVisible && (
        <ControlPanel
          vrSignalsClient={vrSignalsClient}
          connectionStatus={connectionStatus}
          event={event}
          tagData={tagData}
          isLoadingTags={isLoadingTags}
          showTagPanel={showTagPanel}
          setShowTagPanel={setShowTagPanel}
          monitorData={monitorData}
          isLoadingMonitors={isLoadingMonitors}
          showMonitorPanel={showMonitorPanel}
          setShowMonitorPanel={setShowMonitorPanel}
          openingMonitorId={openingMonitorId}
          closingMonitorId={closingMonitorId}
          onGetVRTagList={handleGetVRTagList}
          onGetVRMonitorList={handleGetVRMonitorList}
          onTagClick={onTagClick}
          onOpenMonitor={handleOpenMonitor}
          onCloseMonitor={handleCloseMonitor}
          onReconnect={handleReconnect}
          onToggleFullscreen={toggleFullscreen}
          onClose={() => setIsControlPanelVisible(false)}
          isDragging={isDragging}
          panelPosition={panelPosition}
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
        />
      )}

      {/* Show control panel button */}
      {!isControlPanelVisible && (
        <ShowPanelButton onClick={() => setIsControlPanelVisible(true)} />
      )}
    </div>
  )
}

export default App
