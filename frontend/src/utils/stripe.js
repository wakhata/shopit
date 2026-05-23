import { loadStripe } from '@stripe/stripe-js'

let stripePromise

export const getStripePublishableKey = () =>
    process.env.REACT_APP_STRIPE_API_KEY?.trim() || ''

export const getStripePromise = () => {
    const key = getStripePublishableKey()
    if (!key) {
        return null
    }
    if (!stripePromise) {
        stripePromise = loadStripe(key)
    }
    return stripePromise
}
