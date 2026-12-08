import React from 'react'
import { useState, useRef } from 'react'
import Header from './Header'
import checkValidteData from '../utils/validate'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from 'firebase/auth'
import { auth } from '../utils/firebase'
import { updateProfile } from 'firebase/auth'
import { useDispatch } from 'react-redux'
import { addUser } from '../utils/userSlice'

const Login = () => {
  const dispatch = useDispatch()
  const [isSignInForm, setIsSignInForm] = useState(true)
  const [errMessage, setErrorMessage] = useState(null)
  const email = useRef(null)
  const password = useRef(null)
  const fullName = useRef(null)
  const photoURL = useRef(null)
  const toggleSignInForm = () => {
    setIsSignInForm(!isSignInForm)
  }
  const handelButtonClick = () => {
    const emailValue = email.current?.value ?? ''
    const passwordValue = password.current?.value ?? ''
    const fullNameValue = isSignInForm
      ? undefined
      : fullName.current?.value ?? ''
    const photoURLValue = photoURL.current?.value.trim() ?? ''
    const message = checkValidteData(emailValue, passwordValue, fullNameValue)
    setErrorMessage(message)
    if (message) return
    //Sign In or Sign Up logic here
    if (!isSignInForm) {
      createUserWithEmailAndPassword(auth, emailValue, passwordValue)
        .then(userCredential => {
          // Signed up
          const user = userCredential.user
          updateProfile(user, {
            displayName: fullNameValue,
            photoURL: photoURLValue
          })
            .then(() => {
              // Profile updated!
              dispatch(
                addUser({
                  uid: user.uid,
                  email: user.email,
                  displayName: fullNameValue,
                  photoURL: photoURLValue
                })
              )
            })
            .catch(error => {
              // An error occurred
              // ...
              setErrorMessage(error.message)
            })
        })
        .catch(error => {
          const errorCode = error.code
          const errorMessage = error.message
          setErrorMessage(errorCode + '-' + errorMessage)
        })
    } else {
      signInWithEmailAndPassword(auth, emailValue, passwordValue)
        .then(userCredential => {
          // Signed in
          const user = userCredential.user
          // ...
        })
        .catch(error => {
          const errorCode = error.code
          const errorMessage = error.message
          setErrorMessage(errorCode + '-' + errorMessage)
        })
    }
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
      <form
        onSubmit={e => e.preventDefault()}
        className='relative z-10 mx-auto mt-16 flex w-80 flex-col items-center justify-center bg-black p-8 rounded-lg opacity-90'
      >
        <h1 className='w-full m-2 p-2 text-left text-2xl font-bold text-white'>
          {isSignInForm ? 'Sign In' : 'Sign Up'}
        </h1>
        {!isSignInForm && (
          <input
            ref={fullName}
            type='text'
            placeholder='Full Name'
            className='w-full p-2 m-2 bg-gray-700 placeholder:text-gray-400 text-white'
          />
        )}
        {!isSignInForm && (
          <input
            ref={photoURL}
            type='url'
            placeholder='Profile Photo URL (optional)'
            className='w-full p-2 m-2 bg-gray-700 placeholder:text-gray-400 text-white'
          />
        )}
        <input
          ref={email}
          type='text'
          placeholder='Email Address'
          className='w-full p-2 m-2 bg-gray-700 placeholder:text-gray-400 text-white'
        />
        <input
          ref={password}
          type='password'
          placeholder='Password'
          className='w-full p-2 m-2 bg-gray-700 placeholder:text-gray-400 text-white'
        />
        <p className='whitespace-pre-line text-left text-red-500'>
          {errMessage}
        </p>
        <button
          className='p-4 m-2 bg-red-600 text-white hover:bg-red-700 w-full rounded-lg'
          onClick={handelButtonClick}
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
