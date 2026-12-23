
import { useState } from 'react'
import { useNavigate } from 'react-router'

import { signIn } from '../services/authService'
import './SignInForm.css'

const SignInForm = ({ setUser }) => {
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()

    try {
      const signedInUser = await signIn(formData)

      setUser(signedInUser)
      navigate('/dashboard')
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to sign in. Please try again.')
    }
  }

  return (
    <main className='signin-page'>
      <div className='signin-card'>
      <p className='signin-brand'>MAKAN</p>
      <h1>Sign In</h1>
      <p className='signin-subtitle'>Welcome back! Sign in to your account.</p>
      <p className='error'>{error}</p>

      <form className='signin-form' autoComplete='off' onSubmit={handleSubmit}>
        <div className='signin-field'>
          <label htmlFor='email'>Email:</label>
          <input
            type='email'
            autoComplete='off'
            id='email'
            value={formData.email}
            name='email'
            onChange={handleChange}
            required
          />
        </div>

        <div className='signin-field'>
          <label htmlFor='password'>Password:</label>
          <input
            type='password'
            autoComplete='off'
            id='password'
            value={formData.password}
            name='password'
            onChange={handleChange}
            required
          />
        </div>

        <div className='signin-buttons'>
          <button className='signin-submit-btn' type='submit'>Sign In</button>
          <button className='signin-cancel-btn' type='button' onClick={() => navigate('/')}>Cancel</button>
        </div>
      </form>
      </div>
    </main>
  )
}

export default SignInForm
