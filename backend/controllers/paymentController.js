const Stripe = require('stripe')

const catchAsyncErrors = require('../middlewares/catchAsyncErrors')

const getStripe = () => {
    const key = process.env.STRIPE_SECRET_KEY?.trim()
    if (!key) {
        throw new Error('STRIPE_SECRET_KEY is missing from backend/config/config.env')
    }
    if (key.startsWith('pk_')) {
        throw new Error(
            'STRIPE_SECRET_KEY must be your secret key (sk_...), not the publishable key (pk_...). Check backend/config/config.env'
        )
    }
    return new Stripe(key)
}

// Process payment => /api/v1/payment/process
exports.processPayment = catchAsyncErrors(async (req, res, next) => {
    const stripe = getStripe()
    const paymentIntent = await stripe.paymentIntents.create({
        amount: req.body.amount,
        currency: 'usd',
        // payment_method_types: ['card']
        metadata: {
            integration_check: 'accept_a_payment'
        }
    })

    res.status(200).json({
        success: true,
        client_secret: paymentIntent.client_secret
    })
})

// Send stripe API key => /api/v1/stripeapi
exports.sendStripeApi = catchAsyncErrors(async (req, res, next) => {
    res.status(200).json({
        stripeApiKey: process.env.STRIPE_API_KEY
    })
})
