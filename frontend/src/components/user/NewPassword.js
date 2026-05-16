import React, { Fragment, useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'

import MetaData from '../layout/MetaData'

import { useDispatch, useSelector } from 'react-redux'
import { resetPassword, clearErrors } from '../../actions/authActions'
import { RESET_PASSWORD_RESET } from '../../constants/authConstants'

const NewPassword = () => {

    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    const navigate = useNavigate()
    const { token } = useParams()
    const dispatch = useDispatch()

    const { error, success, loading } = useSelector(state => state.resetPassword)

    useEffect(() => {

        if (error) {
            toast.error(error)
            dispatch(clearErrors())
        }

        if (success) {
            toast.success('Password updated successfully')
            dispatch({ type: RESET_PASSWORD_RESET })
            navigate('/login', { replace: true })
        }

    }, [dispatch, error, success, navigate])

    const submitHandler = (e) => {
        e.preventDefault()

        dispatch(resetPassword(token, { password, confirmPassword }))
    }

    return (
        <Fragment>

            <MetaData title={'New Password Reset'} />

            <div className="row wrapper justify-content-center px-2">
                <div className="col-12 col-md-10 col-lg-5">
                    <form className="shadow-lg" onSubmit={submitHandler}>
                        <h1 className="mb-3">New Password</h1>

                        <div className="form-group">
                            <label htmlFor="password_field">Password</label>
                            <input
                                type="password"
                                id="password_field"
                                className="form-control"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="confirm_password_field">Confirm Password</label>
                            <input
                                type="password"
                                id="confirm_password_field"
                                className="form-control"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button
                            id="new_password_button"
                            type="submit"
                            className="btn btn-block py-3"
                            disabled={loading}
                        >
                            {loading ? 'Saving…' : 'Set Password'}
                        </button>

                    </form>
                </div>
            </div>

        </Fragment>
    )
}

export default NewPassword
