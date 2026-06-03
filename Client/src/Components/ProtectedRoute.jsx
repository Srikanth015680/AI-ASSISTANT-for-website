import React from 'react'
import { Navigate } from 'react-router-dom'

function ProtectedRoute({ user, loading, children }) {
  if (loading) {
    return (
      <div className='min-h-screen flex items-center justify-center bg-white'>
        <div className='flex flex-col items-center gap-4'>

          <div className='relative w-10 h-10'>
            <div className='absolute inset-0 rounded-full border-2 border-violet-100' />
            <div className='absolute inset-0 rounded-full border-2 border-t-violet-500 border-r-transparent border-b-transparent border-l-transparent animate-spin' />
          </div>

          <p className='text-sm text-slate-400 tracking-wide'>Loading...</p>

        </div>
      </div>
    )
  }

  if (!user) return <Navigate to="/login" replace />

  return children;
}

export default ProtectedRoute
