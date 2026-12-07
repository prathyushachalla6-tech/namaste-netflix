import React from 'react'
import { useState } from 'react'
import Header from './Header'

const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState(true)
  const toggleSignInForm = () => {
    setIsSignInForm(!isSignInForm)
  }
  return (
    <div className='relative min-h-screen overflow-hidden'>
      <img
        className='absolute inset-0 h-full w-full object-cover'
        src='https://cdn.mos.cms.futurecdn.net/rDJegQJaCyGaYysj2g5XWY-970-80.jpg.webp'
        alt='Netflix Background'
      />
      <div className='relative z-10'>
        <Header />
      </div>
      <form className='relative z-10 mx-auto mt-16 flex w-80 flex-col items-center justify-center bg-black p-8 rounded-lg opacity-90'>
        <h1 className='w-full m-2 p-2 text-left text-2xl font-bold text-white'>
          {isSignInForm ? 'Sign In' : 'Sign Up'}
        </h1>
          {!isSignInForm && (
        <input
          type='text'
          placeholder='Full Name'
          className='w-full p-2 m-2 bg-gray-700 placeholder:text-gray-400 text-white'
        />
        )}
        <input
          type='text'
          placeholder='Email Address'
          className='w-full p-2 m-2 bg-gray-700 placeholder:text-gray-400 text-white'
        />
        <input
          type='password'
          placeholder='Password'
          className='w-full p-2 m-2 bg-gray-700 placeholder:text-gray-400 text-white'
        />
        <button
          type='submit'
          className='p-4 m-2 bg-red-600 text-white hover:bg-red-700 w-full rounded-lg'
        >
          {isSignInForm ? 'Sign In' : 'Sign Up'}
        </button>
        <p
          className='py-4 text-white cursor-pointer'
          onClick={toggleSignInForm}
        >
          {isSignInForm
            ? ' New to Netflix? Sign Up Now'
            : ' Already registered? Sign in Now'}
        </p>
      </form>
    </div>
  )
}

export default Login
