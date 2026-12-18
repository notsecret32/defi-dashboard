import { cookieStorage, createStorage } from "@wagmi/core"
import { WagmiAdapter } from "@reown/appkit-adapter-wagmi"
import { arbitrum, base, sepolia, AppKitNetwork } from "@reown/appkit/networks"

export const projectId = process.env.NEXT_PUBLIC_PROJECT_ID

if (!projectId) {
  throw new Error("Project ID is not defined")
}

export const networks: [AppKitNetwork, ...AppKitNetwork[]] = [
  arbitrum,
  base,
  sepolia,
]

/** Public RPCs wallets can add. WalletConnect's proxy URL crashes some extensions. */
export const customRpcUrls = {
  [`eip155:${arbitrum.id}`]: [{ url: "https://arbitrum-one-rpc.publicnode.com" }],
  [`eip155:${base.id}`]: [{ url: "https://base-rpc.publicnode.com" }],
  [`eip155:${sepolia.id}`]: [
    { url: "https://ethereum-sepolia-rpc.publicnode.com" },
  ],
}

export const wagmiAdapter = new WagmiAdapter({
  storage: createStorage({
    storage: cookieStorage,
  }),
  ssr: true,
  projectId,
  networks,
  customRpcUrls,
})

export const config = wagmiAdapter.wagmiConfig
