import React, { Fragment, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

import MetaData from '../layout/MetaData'

import { useDispatch, useSelector } from 'react-redux'
import { updatePassword, clearErrors } from '../../actions/authActions'
import { UPDATE_PASSWORD_RESET } from '../../constants/authConstants'

const UpdatePassword = () => {

    const [oldPassword, setOldPassword] = useState('')
    const [password, setPassword] = useState('')

    const navigate = useNavigate()
    const dispatch = useDispatch()

    const { error, isUpdated, loading } = useSelector(state => state.user)

    useEffect(() => {

        if (error) {
            toast.error(error)
            dispatch(clearErrors())
        }

        if (isUpdated) {
            toast.success('Password updated successfully')
            navigate('/me')
            dispatch({ type: UPDATE_PASSWORD_RESET })
        }

    }, [dispatch, error, isUpdated, navigate])

    const submitHandler = (e) => {
        e.preventDefault()

        dispatch(updatePassword({ oldPassword, password }))
    }

    return (
        <Fragment>
            <MetaData title={'Change Password'} />

            <div className="row wrapper justify-content-center px-2">
                <div className="col-12 col-md-10 col-lg-5">
                    <form className="shadow-lg" onSubmit={submitHandler}>
                        <h1 className="mt-2 mb-5">Update Password</h1>
                        <div className="form-group">
                            <label htmlFor="old_password_field">Old Password</label>
                            <input
                                type="password"
                                id="old_password_field"
                                className="form-control"
                                value={oldPassword}
                                onChange={(e) => setOldPassword(e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="new_password_field">New Password</label>
                            <input
                                type="password"
                                id="new_password_field"
                                className="form-control"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button type="submit" className="btn update-btn w-100 mt-4 mb-3" disabled={loading}>
                            {loading ? 'Updating…' : 'Update Password'}
                        </button>
                    </form>
                </div>
            </div>

        </Fragment>
    )
}

export default UpdatePassword
