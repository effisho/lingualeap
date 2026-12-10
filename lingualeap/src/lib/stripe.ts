export const stripePublishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY as string | undefined

export function openPremiumCheckout() {
  const paymentLink = import.meta.env.VITE_STRIPE_PREMIUM_PAYMENT_LINK as string | undefined
  if (!paymentLink || paymentLink.includes('your_payment_link')) {
    throw new Error('Add your Stripe Premium payment link to VITE_STRIPE_PREMIUM_PAYMENT_LINK.')
  }
  window.location.assign(paymentLink)
}
