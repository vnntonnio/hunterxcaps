import { INSTAGRAM_DM_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../data/products'

const buildMessage = (productName, productId) =>
  `Hola! Quiero comprar/consultar por ${productName} (ID: ${productId}). Esta disponible?`

export const instagramService = {
  openProfile: () => {
    window.open(INSTAGRAM_URL, '_blank', 'noopener,noreferrer')
  },

  consultProduct: async (productName, productId) => {
    const message = buildMessage(productName, productId)

    try {
      await navigator.clipboard.writeText(message)
    } catch {
      // Clipboard can be blocked by the browser; the Instagram DM link still opens.
    }

    window.open(INSTAGRAM_DM_URL, '_blank', 'noopener,noreferrer')
  },

  getProfileUrl: () => INSTAGRAM_URL,
  getHandle: () => INSTAGRAM_HANDLE,
}
