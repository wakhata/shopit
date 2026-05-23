import React, { Fragment } from 'react'
import { Link } from 'react-router-dom'
import MetaData from '../layout/MetaData'

const OrderSuccess = () => {
    return (
        <Fragment>
            <MetaData title={'Order Success'} />

            <div className="row justify-content-center">
                <div className="col-12 col-md-8 col-lg-6 mt-4">
                    <div className="order-success-card text-center shadow-lg p-5">
                        <i className="fa fa-check-circle order-success-icon" aria-hidden="true"></i>

                        <h2 className="mt-4 mb-3">Your Order has been placed successfully.</h2>

                        <p className="text-muted mb-4">
                            Thank you for your purchase. You can view your order details anytime.
                        </p>

                        <Link to="/orders/me" className="btn btn-block py-3" id="view_order_details">
                            Go to Orders
                        </Link>

                        <Link to="/" className="btn btn-link mt-3">
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </div>
        </Fragment>
    )
}

export default OrderSuccess
