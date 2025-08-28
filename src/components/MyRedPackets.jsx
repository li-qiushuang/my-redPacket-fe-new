// components/MyRedPackets.jsx
import { useState, useEffect } from 'react'
import { useAccount } from 'wagmi'
import { useRedPacket } from './../../hooks/useRedPacket'
import './../../App.css'

export const MyRedPackets = () => {
  const { isConnected } = useAccount()
  const { getMyCreatedPackets } = useRedPacket()
  const [packets, setPackets] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  const loadMyPackets = async () => { 
    setIsLoading(true)
    try {
      const myPackets = await getMyCreatedPackets()
      setPackets(myPackets)
    } catch (error) {
      console.error('加载红包失败:', error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (isConnected) {
      loadMyPackets()
    }
  }, [isConnected])

  if (!isConnected) {
    return <div className="notification warning">请先连接钱包以查看红包</div>
  }

  return (
    <div className="my-red-packets">
     <>
      <h2>我发送的红包</h2>
      <button onClick={loadMyPackets}  className="refresh-btn"> 刷新列表 </button>
     </> 
      

      {isLoading ? (
        <div>加载中...</div>
      ) : packets.length === 0 ? (
        <div>您还没有发送过红包</div>
      ) : (
        <div className="packets-list">
          {packets.map((packet) => (
            <div key={packet.packetId} className="packet-item">
              <h4>红包ID: {`${packet.packetId.slice(0, 6)}...${packet.packetId.slice(-4)}`}<button 
                className='copy-btn'
                onClick={() => {
                  navigator.clipboard.writeText(packet.packetId)
                  // alert('已复制到剪贴板')
                }}> 复制 </button></h4>
              <p>总金额: {packet.totalAmount} ETH</p>
              <p>数量: {packet.claimedCount}/{packet.totalCount} 已领取</p>
              <p>剩余金额: {packet.remainingAmount} ETH</p>
              <p>状态: {packet.isActive ? '进行中' : '已结束'}</p> 
              {/* <p>完整红包ID: {packet.packetId}</p>  */}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}