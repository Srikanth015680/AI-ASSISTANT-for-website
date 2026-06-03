import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import logo from "../assets/logo.png"
import { FiLogOut, FiMenu, FiX } from "react-icons/fi";
import axios from 'axios';
import { ServerUrl } from '../App';
import toast from 'react-hot-toast';

function Navbar({ user, setUser }) {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = async () => {
    try {
      await axios.get(ServerUrl + "/api/auth/logout", { withCredentials: true })
      setUser(null)
      toast.success("Logout Successfully")
      navigate("/login")
    } catch (error) {
      toast.error("logout failed")
      console.log(error)
    }
  }

  return (
    <div className='sticky top-0 z-50 backdrop-blur-xl bg-white/90 border-b border-slate-100/80'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between'>

        {/* Logo */}
        <div onClick={() => navigate("/")} className='flex items-center gap-2.5 cursor-pointer select-none'>
          <img src={logo} alt="logo" className='h-8 w-auto object-contain' />
          <h1 className='font-bold text-[18px] text-slate-800 leading-none tracking-tight'>
            Shifra{" "}
            <span className='text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-emerald-400'>AI</span>
          </h1>
        </div>

        {/* Desktop Nav */}
        {user && (
          <div className='hidden md:flex items-center gap-2.5'>

            <button
              onClick={() => navigate("/builder")}
              className='px-4 py-2 rounded-xl bg-gradient-to-r from-violet-500 to-emerald-400 text-white text-sm font-medium hover:opacity-90 hover:scale-[1.02] transition-all duration-200 cursor-pointer shadow-[0_2px_12px_rgba(139,92,246,0.30)]'
            >
              Builder
            </button>

            <button
              onClick={() => navigate("/billing")}
              className='px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-600 text-sm font-medium hover:border-violet-300 hover:text-violet-600 transition-all duration-200 cursor-pointer'
            >
              Billing
            </button>

            {/* User Pill */}
            <div className='flex items-center gap-2.5 px-3 py-1.5 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-sm'>

              <div className='w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-emerald-400 flex items-center justify-center flex-shrink-0'>
                <span className='text-white text-xs font-bold'>
                  {user?.name.charAt(0).toUpperCase()}
                </span>
              </div>

              <div className='max-w-[130px]'>
                <p className='text-sm font-semibold text-slate-800 truncate leading-tight'>{user.name}</p>
                <p className='text-[11px] text-slate-400 truncate'>{user.email}</p>
              </div>

              <button
                onClick={handleLogout}
                className='ml-0.5 p-1 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all duration-200 cursor-pointer'
              >
                <FiLogOut size={15} />
              </button>

            </div>

          </div>
        )}

        {/* Mobile hamburger */}
        {user && (
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className='md:hidden p-1.5 rounded-lg text-slate-600 hover:text-violet-500 hover:bg-slate-100 transition-all duration-200'
          >
            {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        )}

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className='md:hidden px-4 pb-4'>
          <div className='bg-white rounded-2xl border border-slate-200/80 shadow-[0_8px_32px_rgba(0,0,0,0.08)] p-4'>

            {/* User info */}
            <div className='flex items-center gap-3 pb-4 border-b border-slate-100'>
              <div className='w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-emerald-400 flex items-center justify-center flex-shrink-0'>
                <span className='text-white text-sm font-bold'>
                  {user?.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className='flex-1 overflow-hidden'>
                <p className='text-sm font-semibold text-slate-800 truncate'>{user.name}</p>
                <p className='text-xs text-slate-400 truncate'>{user.email}</p>
              </div>
            </div>

            {/* Nav buttons */}
            <div className='flex flex-col gap-2.5 mt-4'>
              <button
                className='w-full py-2.5 rounded-xl bg-gradient-to-r from-violet-500 to-emerald-400 text-white text-sm font-medium shadow-[0_2px_12px_rgba(139,92,246,0.25)] hover:opacity-90 transition-opacity'
                onClick={() => { navigate("/builder"); setMenuOpen(false) }}
              >
                Builder
              </button>
              <button
                className='w-full py-2.5 rounded-xl border border-slate-200 bg-white text-slate-600 text-sm font-medium hover:border-violet-300 transition-colors'
                onClick={() => { navigate("/billing"); setMenuOpen(false) }}
              >
                Billing
              </button>
            </div>

            {/* Logout */}
            <button
              onClick={() => { setMenuOpen(false); handleLogout() }}
              className='mt-3 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 transition-colors text-sm font-medium'
            >
              <FiLogOut size={15} /> Log Out
            </button>

          </div>
        </div>
      )}

    </div>
  )
}

export default Navbar
