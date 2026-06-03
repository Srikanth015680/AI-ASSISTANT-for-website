import axios from 'axios';
import React from 'react'
import { useEffect } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { ServerUrl } from '../App';

function Billing({ user, setUser }) {
  const navigate = useNavigate()

  useEffect(() => {
    if (user && !user.isSetupComplete) {
      toast.error("Setup your assistant first");
      navigate("/builder");
    }
  }, [])

  const remainingMessages = Math.max(
    0,
    (user?.requestLimit || 0) - (user?.totalMessages || 0)
  );

  const remainingDays = user?.proExpiresAt
    ? Math.max(
        0,
        Math.ceil(
          (new Date(user.proExpiresAt) - new Date()) / (1000 * 60 * 60 * 24)
        )
      )
    : 0;

  const handlePay = async () => {
    try {
      const res = await axios.post(
        ServerUrl + "/api/billing/order",
        { plan: "pro" },
        { withCredentials: true }
      )
      const order = res.data.order
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "ShifraAI",
        description: "Pro Plan",
        order_id: order.id,
        handler: async (response) => {
          const verifyRes = await axios.post(
            ServerUrl + "/api/billing/verify",
            response,
            { withCredentials: true }
          )
          if (verifyRes.data.success) {
            toast.success("Payment successful")
            setUser(verifyRes.data.user)
          }
        },
        theme: { color: "#7c3aed" },
      }
      const razorpay = new window.Razorpay(options)
      razorpay.open()
    } catch (error) {
      toast.error("Payment failed")
      console.log(error)
    }
  }

  const geminiStatusColor =
    user?.geminiStatus === "active"
      ? "text-emerald-500"
      : user?.geminiStatus === "invalid"
      ? "text-red-500"
      : "text-amber-500"

  return (
    <div className='min-h-screen bg-slate-50 px-4 py-10'>
      <div className='max-w-5xl mx-auto'>

        {/* Header */}
        <div className='mb-8'>
          <h2 className='text-2xl font-bold text-slate-900 tracking-tight'>
            Billing & Subscription
          </h2>
          <p className='text-slate-400 mt-1 text-sm'>Manage your AI assistant plan and usage.</p>
        </div>

        {/* Stats row */}
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-3'>

          <div className='bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm'>
            <p className='text-xs text-slate-400 uppercase tracking-widest'>Current Plan</p>
            <h2 className='text-xl font-bold text-slate-900 mt-1.5 capitalize'>{user?.plan}</h2>
          </div>

          <div className='bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm'>
            <p className='text-xs text-slate-400 uppercase tracking-widest'>Gemini Status</p>
            <h2 className={`text-xl font-bold mt-1.5 capitalize ${geminiStatusColor}`}>
              {user?.geminiStatus}
            </h2>
          </div>

          <div className='bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm'>
            <p className='text-xs text-slate-400 uppercase tracking-widest'>
              {user?.plan === "free" ? "Messages Left" : "Plan Expiry"}
            </p>
            <h2 className='text-xl font-bold text-slate-900 mt-1.5'>
              {user?.plan === "free" ? remainingMessages : `${remainingDays} Days`}
            </h2>
          </div>

        </div>

        {/* Plans */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-5 mt-8'>

          {/* Free */}
          <div className='bg-white rounded-2xl p-8 border border-slate-200/80 shadow-sm flex flex-col'>
            <p className='text-xs text-slate-400 uppercase tracking-widest'>Free Plan</p>
            <div className='flex items-baseline gap-1 mt-4'>
              <span className='text-4xl font-bold text-slate-900'>₹0</span>
            </div>
            <p className='text-slate-400 text-sm mt-1'>Forever free</p>

            <ul className='mt-6 space-y-3 text-sm text-slate-600 flex-1'>
              {["200 AI messages", "Voice assistant", "Navigation support", "Basic customization"].map(f => (
                <li key={f} className='flex items-center gap-2'>
                  <span className='w-1.5 h-1.5 rounded-full bg-slate-300 flex-shrink-0' />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Pro */}
          <div className='relative rounded-2xl p-8 bg-gradient-to-br from-violet-600 via-violet-500 to-emerald-400 text-white shadow-[0_4px_32px_rgba(124,58,237,0.30)] flex flex-col overflow-hidden'>

            {/* subtle texture */}
            <div className='absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(255,255,255,0.12),transparent)] pointer-events-none' />

            <div className='relative'>
              <p className='text-xs text-white/60 uppercase tracking-widest'>Pro Plan</p>
              <div className='flex items-baseline gap-1 mt-4'>
                <span className='text-4xl font-bold text-white'>₹699</span>
              </div>
              <p className='text-white/60 text-sm mt-1'>3 months access</p>

              <ul className='mt-6 space-y-3 text-sm text-white/85 flex-1'>
                {[
                  "Unlimited AI messages",
                  "Advanced AI assistant",
                  "Priority performance",
                  "Unlimited navigation",
                  "Premium support",
                ].map(f => (
                  <li key={f} className='flex items-center gap-2'>
                    <span className='w-1.5 h-1.5 rounded-full bg-white/50 flex-shrink-0' />
                    {f}
                  </li>
                ))}
              </ul>

              <button
                onClick={handlePay}
                disabled={user?.plan === "pro"}
                className={`mt-8 h-12 w-full rounded-xl font-semibold text-sm transition-all duration-200 ${
                  user?.plan === "pro"
                    ? "bg-white/20 text-white/60 cursor-default"
                    : "bg-white text-violet-700 hover:bg-white/90 hover:scale-[1.01] cursor-pointer shadow-sm"
                }`}
              >
                {user?.plan === "pro" ? "Active Plan ✓" : "Upgrade Now"}
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  )
}

export default Billing
