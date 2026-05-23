import React, { useMemo } from 'react'
import { Elements } from '@stripe/react-stripe-js'
import { Link } from 'react-router-dom'
import { getStripePromise, getStripePublishableKey } from '../../utils/stripe'
import Payment from './Payment'

const StripeCheckout = () => {
    const stripeKey = getStripePublishableKey()

    const stripePromise = useMemo(() => {
        if (!stripeKey) {
            return null
        }
        return getStripePromise()
    }, [stripeKey])

    if (!stripeKey) {
        return (
            <div className="alert alert-danger my-5">
                <h4>Payment unavailable</h4>
                <p className="mb-0">
                    Stripe is not configured. Add <code>REACT_APP_STRIPE_API_KEY</code> to{' '}
                    <code>frontend/.env</code>, then restart the frontend dev server (
                    <code>npm start</code> from the <code>frontend</code> folder).
                </p>
                <Link to="/confirm" className="btn btn-primary mt-3">
                    Back to confirm order
                </Link>
            </div>
        )
    }

    return (
        <Elements stripe={stripePromise}>
            <Payment />
        </Elements>
    )
}

export default StripeCheckout
