import { useState } from 'react'
import { WagmiProvider, createConfig, http } from 'wagmi'
import { mainnet, sepolia } from 'wagmi/chains'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { injected } from 'wagmi/connectors'
import { WalletConnector } from './src/components/WalletConnector'
import { SendRedPacket } from './src/components/SendRedPacket'
import { ClaimRedPacket } from './src/components/ClaimRedPacket'
import { MyRedPackets } from './src/components/MyRedPackets'
import './App.css'

// 创建查询客户端
const queryClient = new QueryClient()

// 配置wagmi - 使用Sepolia测试网
const config = createConfig({
  chains: [sepolia],
  connectors: [injected()],
  transports: {
    [sepolia.id]: http(),
  },
})

function App() {
  const [activeTab, setActiveTab] = useState('send')

  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <div className="app">
          <header className="app-header">
            <h1>🧧 Web3红包应用</h1>
            <WalletConnector />
          </header>

          <main className="app-main">
            <div className="tab-navigation">
              <button onClick={() => setActiveTab('send')}>发红包</button>
              <button onClick={() => setActiveTab('claim')}>抢红包</button>
              <button onClick={() => setActiveTab('myPackets')}>我的红包</button>
            </div>

            <div className="tab-content">
              {activeTab === 'send' && <SendRedPacket />}
              {activeTab === 'claim' && <ClaimRedPacket />}
              {activeTab === 'myPackets' && <MyRedPackets />}
            </div>
          </main>
        </div>
      </QueryClientProvider>
    </WagmiProvider>
  )

}

export default App