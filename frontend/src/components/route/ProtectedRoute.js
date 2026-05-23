import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'

import Loader from '../layout/Loader'

const ProtectedRoute = ({ children, isAdmin = false }) => {

    const location = useLocation()
    const { isAuthenticated, loading, user } = useSelector(state => state.auth)

    if (loading) {
        return <Loader />
    }

    if (!isAuthenticated) {
        return <Navigate to={`/login?redirect=${encodeURIComponent(location.pathname)}`} replace />
    }

    if (isAdmin === true && user?.role !== 'admin') {
        return <Navigate to="/" replace />
    }

    return children
}

export default ProtectedRoute
