import React from 'react'
import { signOut } from 'firebase/auth'
import { auth } from '../utils/firebase'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { addUser, removeUser } from '../utils/userSlice'
import { onAuthStateChanged } from 'firebase/auth'

const Header = () => {
  const navigate = useNavigate()
  const user = useSelector(store => store.user)
  const dispatch = useDispatch()
  const handleSignOut = () => {
    // Sign out logic here
    signOut(auth)
      .then(() => {
        // Sign-out successful.
        dispatch(removeUser())
        navigate('/')
      })
      .catch(error => {
        // An error happened.
        console.error('Error signing out:', error)
      })
  }
  useEffect(() => {
    onAuthStateChanged(auth, user => {
      if (user) {
        // User is signed in, see docs for a list of available properties
        // https://firebase.google.com/docs/reference/js/auth.user
        const { uid, email, displayName, photoURL } = user
        dispatch(addUser({ uid, email, displayName, photoURL }))
        navigate('/browse')
      } else {
        // User is signed out
        dispatch(removeUser())
        navigate('/')
      }
    })
  }, [])
  return (
    <div className='flex justify-between items-center  p-4'>
      <img
        className='h-16 w-auto m-10 bg-gradient-to-b from-black'
        src='https://occ.a.nflxso.net/dnmt/api/v6/iL4oJVDYZ8KLSrJ6eG2OwtghbfQ/AAAAAfvXMV3j5jJJXHjWo2Gzv6WgejyykrPhC9EcFZUmNc8K7TEnKH0bpu6QcY6xacpJ3nIGLg_23K6IhF5es11UpRhFBqmonagG17QKc71Yo5VREDM2ZMZ4AHKOnEIPj8i5NEON31iYaZQ.svg'
        alt='Netflix Logo'
      />
      <div>
        {user?.photoURL && (
          <img
            className='w-10 h-10 rounded'
            src={user.photoURL}
            alt='Netflix Profile'
          />
        )}
        <button
          onClick={() => {
            handleSignOut()
          }}
        >
          Sign Out
        </button>
      </div>
    </div>
  )
}

export default Header
