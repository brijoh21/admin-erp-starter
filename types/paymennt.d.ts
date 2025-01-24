interface PaymenntCheckoutOptions {
  sessionId: string
  onSuccess: (result: any) => void
  onError: (error: any) => void
  onCancel: () => void
}

interface PaymenntSDK {
  init: (config: { publicKey: string }) => void
  checkout: (options: PaymenntCheckoutOptions) => void
}

declare global {
  interface Window {
    Paymennt: PaymenntSDK
  }
}

export {} 