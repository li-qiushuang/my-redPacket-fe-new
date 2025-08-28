import { useState } from 'react'
import { useAccount } from 'wagmi'
import { useRedPacket } from './../../hooks/useRedPacket'

export const ClaimRedPacket = () => {
  const { isConnected } = useAccount()
  const { claimRedPacket, checkRedPacketStatus } = useRedPacket()
  const [packetId, setPacketId] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [status, setStatus] = useState('')
  const [packetInfo, setPacketInfo] = useState(null)

  const handleCheckStatus = async () => {
    if (!packetId) {
      setStatus('请输入红包ID')
      return
    }
    
    // setIsLoading(true)
    // setStatus('查询中...')
    
    try {
      const info = await checkRedPacketStatus(packetId)
      setPacketInfo(info)
      console.log('1111111111111111--',info)
      if (info.claimed) {
        setStatus('您已经领取过这个红包了')
      } else if (info.remaining === 0) {
        setStatus('这个红包已经被抢完了')
      } else {
        setStatus(`红包状态: 剩余 ${info.totalCount - info.claimedCount}/${info.totalCount} 个，总金额 ${info.totalAmount} ETH`)
      }
    } catch (error) {
      setStatus(`查询失败: ${error.message}`)
    } finally {
      setIsLoading(false)
    }
  }

  const handleClaim = async () => {
    if (!isConnected) {
      setStatus('请先连接钱包')
      return
    }
    
    if (!packetId) {
      setStatus('请输入红包ID')
      return
    }
    
    // setIsLoading(true)
    // setStatus('领取中...')
    
    try {
      const result = await claimRedPacket(packetId)
      
      if (result.success) {
        setStatus(`领取成功! 获得 ${result.amount} ETH`)
        // 刷新红包状态
        handleCheckStatus()
      } else {
        setStatus(`领取失败: ${result.error}`)
      }
    } catch (error) {
      setStatus(`领取失败: ${error.message}`)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="claim-red-packet">
      <h2>抢红包</h2>
      
      {!isConnected ? (
        <div className="notification warning">
          请先连接钱包以领取红包
        </div>
      ) : (
        <>
          <div className="form-group">
            <label>红包ID</label>
            <input
              type="text"
              value={packetId}
              onChange={(e) => setPacketId(e.target.value)}
              placeholder="输入红包ID"
            />
          </div>
          
          <div className="action-buttons">
            <button 
              onClick={handleCheckStatus} 
              disabled={isLoading}
              className="check-btn"
            >
              查询状态
            </button>
            
            <button 
              onClick={handleClaim} 
              disabled={isLoading}
              className="claim-btn"
            >
              抢红包
            </button>
          </div>
          
          {status && (
            <div className={`status ${status.includes('成功') ? 'success' : 'error'}`}>
              {status}
            </div>
          )}
          
          {packetInfo && (
            <div className="packet-info">
              <h3>红包信息</h3>
              <p>创建者: {packetInfo.creator}</p>
              <p>总金额: {packetInfo.totalAmount} ETH</p>
              <p>红包数量: {packetInfo.totalCount} 个</p>
              <p>剩余数量: {packetInfo.totalCount - packetInfo.claimedCount} 个</p>
              <p>祝福语: {packetInfo.message}</p>
            </div>
          )}
        </>
      )}
    </div>
  )
}