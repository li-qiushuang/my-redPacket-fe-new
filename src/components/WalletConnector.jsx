import { useAccount, useConnect, useDisconnect } from 'wagmi'

export const WalletConnector = () => {
  const { address, isConnected } = useAccount()
  const { connect, connectors } = useConnect()
  const { disconnect } = useDisconnect()

  // 格式化地址显示
  const formatAddress = (addr) => {
    return addr ? `${addr.slice(0, 6)}...${addr.slice(-4)}` : ''
  }

  if (isConnected) {
    return (
      <div className="wallet-connector">
        <span className="wallet-address">{formatAddress(address)}</span>
        <button onClick={() => disconnect()} className="disconnect-btn">
          断开连接
        </button>
      </div>
    )
  }

  return (
    <div className="wallet-connector">
      {connectors.map((connector) => (
        <button
          key={connector.uid}
          onClick={() => connect({ connector })}
          className="connect-btn"
        >
          连接{connector.name}
        </button>
      ))}
    </div>
  )
}