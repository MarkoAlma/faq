import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Faq } from './components/Faq'

function App() {


  return (
    <>
      <div className='min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 flex justify-center items-center'>
        <div className='max-w-3xl bg-white shadow-xl rounded-2xl p-8'>
          <h1 className='text-3xl font-bold text-center text-indigo-800 mb-6'>Questions and Answers about Login</h1>
          <Faq/>
        </div>
      </div>
    </>
  )
}

export default App
