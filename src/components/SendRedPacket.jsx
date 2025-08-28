
import { useState } from 'react'
import { useAccount } from 'wagmi'
import { parseEther } from 'ethers'
import { useRedPacket } from './../../hooks/useRedPacket'

export const SendRedPacket = () => {
  const { isConnected } = useAccount()
  const { sendRedPacket } = useRedPacket()
  const [amount, setAmount] = useState('')
  const [count, setCount] = useState('')
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [status, setStatus] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!isConnected) {
      setStatus('请先连接钱包')
      return
    }

    if (!amount || !count) {
      setStatus('请填写金额和红包数量')
      return
    }

    // setIsLoading(true)
    setStatus('发送中...')

    try {
      const totalAmount = parseEther(amount)
      const result = await sendRedPacket(totalAmount, parseInt(count), message || '恭喜发财!')
      console.log('result', result)

      if (result.success) {
        // 显示红包ID和交易哈希
        setStatus(`红包发送成功! 
                  交易哈希: ${result.hash}
                  红包ID: ${result.packetId}`)
        setAmount('')
        setCount('')
        setMessage('')
      } else {
        setStatus(`发送失败: ${result.error}`)
      }
    } catch (error) {
      console.error('完整错误信息:', error)
      setStatus(`发送失败: ${error.message}`)
    } finally {
      // setIsLoading(false)
    }
  }

  return (
    <div className="send-red-packet">
      <h2>发红包</h2>

      {!isConnected ? (
        <div className="notification warning">
          请先连接钱包以发送红包
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>总金额 (ETH)</label>
            <input
              type="number"
              step="0.001"
              min="0.001"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="输入红包总金额"
            />
          </div>

          <div className="form-group">
            <label>红包数量</label>
            <input
              type="number"
              min="1"
              max="100"
              value={count}
              onChange={(e) => setCount(e.target.value)}
              placeholder="输入红包数量"
            />
          </div>

          <div className="form-group">
            <label>祝福语 (可选)</label>
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="恭喜发财，万事如意!"
            />
          </div>

          <button
            type="submit"
            // disabled={isLoading}
            className="submit-btn"
          >
            {/* {isLoading ? '发送中...' : '发送红包'} */}
            发送红包
          </button>

          {status && (
            <div className={`status ${status.includes('成功') ? 'success' : 'error'}`}>
              {status}
            </div>
          )}
        </form>
      )}
    </div>
  )
}