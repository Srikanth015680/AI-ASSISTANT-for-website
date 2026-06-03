import React from 'react'
import { HiOutlineSparkles, HiOutlineMicrophone } from "react-icons/hi";
import { HiOutlineBolt, HiOutlineCodeBracket } from "react-icons/hi2";
import { FcGoogle } from "react-icons/fc";
import logo from "../assets/logo.png"
import { signInWithPopup } from 'firebase/auth';
import { auth, provider } from '../utils/firebase';
import axios from "axios"
import { ServerUrl } from '../App';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

function Login({ setUser }) {
  const navigate = useNavigate()

  const FEATURES = [
    {
      icon: <HiOutlineMicrophone />,
      title: "Voice AI",
      desc: "Natural real-time voice conversations.",
    },
    {
      icon: <HiOutlineSparkles />,
      title: "Smart Navigation",
      desc: "Navigate pages using voice commands.",
    },
    {
      icon: <HiOutlineCodeBracket />,
      title: "Easy Embed",
      desc: "Add assistant using one script tag.",
    },
    {
      icon: <HiOutlineBolt />,
      title: "Fast Responses",
      desc: "Optimized Gemini AI responses.",
    },
  ];

  const handleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider)
      const { displayName, email } = result.user
      const res = await axios.post(
        ServerUrl + "/api/auth/google",
        { name: displayName, email },
        { withCredentials: true }
      )
      setUser(res.data)
      toast.success("Login successfully")
      navigate("/")
    } catch (error) {
      toast.error("Login failed")
      console.log(error)
    }
  }

  return (
    <div className='min-h-screen bg-white overflow-hidden'>

      {/* subtle background blobs */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-violet-100/60 blur-[120px] rounded-full -translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-emerald-100/50 blur-[120px] rounded-full translate-x-1/3 translate-y-1/3" />
      </div>

      <div className='relative max-w-7xl mx-auto px-6 py-16 lg:py-24'>
        <div className='grid lg:grid-cols-2 gap-16 items-center'>

          {/* ── Left ── */}
          <div>
            <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 bg-slate-50 text-slate-600 text-sm font-medium'>
              <HiOutlineSparkles className='text-violet-500' />
              AI Voice Assistant Platform
            </div>

            <h1 className='mt-8 text-5xl lg:text-7xl font-black leading-[1.05] tracking-tight text-slate-900'>
              Build AI Assistants
              <span className='block text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-emerald-400'>
                For Any Website
              </span>
            </h1>

            <p className='mt-7 text-lg text-slate-500 leading-8 max-w-lg'>
              Create customizable AI voice assistants that talk,
              guide users, and integrate into any website instantly.
            </p>

            <button
              onClick={handleLogin}
              className='mt-10 h-14 px-7 rounded-2xl bg-gradient-to-r from-violet-500 to-emerald-400 text-white text-base font-semibold flex items-center gap-3 shadow-[0_4px_24px_rgba(124,58,237,0.28),0_8px_48px_rgba(52,211,153,0.18)] hover:opacity-90 hover:scale-[1.02] transition-all duration-200 cursor-pointer'
            >
              <span className='w-8 h-8 rounded-full bg-white flex items-center justify-center flex-shrink-0'>
                <FcGoogle className='text-xl' />
              </span>
              Continue with Google
            </button>

            <p className='mt-4 text-sm text-slate-400'>Free plan includes 200 AI responses</p>
          </div>

          {/* ── Right ── */}
          <div className='relative'>

            <div className='absolute inset-0 bg-gradient-to-br from-violet-200/40 to-emerald-200/30 blur-[100px] rounded-full' />

            <div className='relative rounded-3xl border border-slate-200/80 bg-white shadow-[0_8px_40px_rgba(0,0,0,0.07)] p-8 overflow-hidden'>

              {/* Card header */}
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-xs text-slate-400 uppercase tracking-widest'>Platform</p>
                  <h2 className='mt-1 text-2xl font-bold text-slate-900 tracking-tight'>Features</h2>
                </div>

                <div className='w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-emerald-400 flex items-center justify-center shadow-[0_4px_20px_rgba(124,58,237,0.30)] p-3'>
                  <img src={logo} alt="logo" className='w-full h-full object-contain' />
                </div>
              </div>

              {/* Feature list */}
              <div className='mt-8 space-y-4'>
                {FEATURES.map(({ icon, title, desc }, index) => (
                  <div
                    key={index}
                    className='flex gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-4 hover:border-slate-200 hover:bg-white transition-all duration-200'
                  >
                    <div className='min-w-[48px] h-[48px] rounded-xl bg-gradient-to-br from-violet-500 to-emerald-400 text-white text-xl flex items-center justify-center shadow-[0_4px_16px_rgba(124,58,237,0.22)] flex-shrink-0'>
                      {icon}
                    </div>
                    <div>
                      <h3 className='text-slate-900 text-sm font-semibold'>{title}</h3>
                      <p className='mt-1 text-sm leading-6 text-slate-500'>{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>
      </div>

    </div>
  )
}

export default Login
