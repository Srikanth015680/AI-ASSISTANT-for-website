import React, { useState } from 'react'
import { CiMicrophoneOn } from "react-icons/ci";

const themes = {
  dark: {
    bg: "bg-[#080d1f]",

    overlay:
      "bg-[radial-gradient(ellipse_80%_45%_at_50%_0%,rgba(124,58,237,0.22),transparent)]",

    orb:
      "from-cyan-400 via-violet-500 to-pink-500",

    cardBorder:
      "border border-white/[0.07]",

    text:
      "text-white/95 tracking-tight",

    sub:
      "text-white/50",

    listening:
      "text-emerald-400 tracking-widest uppercase text-[11px]",

    wave:
      "bg-emerald-400",

    button:
      "from-violet-600 to-blue-500",

    micGlow:
      "shadow-[0_0_40px_rgba(109,40,217,0.55),0_0_80px_rgba(79,140,255,0.30)]",
  },

  light: {
    bg:
      "bg-white",

    overlay:
      "bg-[radial-gradient(ellipse_80%_40%_at_50%_0%,rgba(59,130,246,0.10),transparent)]",

    orb:
      "from-sky-300 via-cyan-300 to-fuchsia-300",

    cardBorder:
      "border border-slate-200",

    text:
      "text-slate-900 tracking-tight",

    sub:
      "text-slate-500",

    listening:
      "text-blue-500 tracking-widest uppercase text-[11px]",

    wave:
      "bg-blue-500",

    button:
      "from-blue-500 to-cyan-400",

    micGlow:
      "shadow-[0_0_40px_rgba(59,130,246,0.40),0_0_80px_rgba(6,182,212,0.22)]",
  },

  glass: {
    bg:
      "bg-black/25 backdrop-blur-[48px]",

    overlay:
      "bg-[radial-gradient(ellipse_70%_40%_at_50%_0%,rgba(255,255,255,0.06),transparent)]",

    orb:
      "from-sky-200 via-violet-300 to-fuchsia-300",

    cardBorder:
      "border border-white/[0.09]",

    text:
      "text-white/95 tracking-tight",

    sub:
      "text-white/55",

    listening:
      "text-cyan-200 tracking-widest uppercase text-[11px]",

    wave:
      "bg-cyan-200",

    button:
      "from-sky-400/70 to-violet-500/70",

    micGlow:
      "shadow-[0_0_40px_rgba(34,211,238,0.30),0_0_80px_rgba(139,92,246,0.22)]",
  },

  neon: {
    bg:
      "bg-[#020e08]",

    overlay:
      "bg-[radial-gradient(ellipse_70%_40%_at_50%_0%,rgba(16,185,129,0.18),transparent)]",

    orb:
      "from-emerald-300 via-teal-400 to-cyan-300",

    cardBorder:
      "border border-emerald-500/[0.15]",

    text:
      "text-emerald-50 tracking-tight",

    sub:
      "text-emerald-100/55",

    listening:
      "text-emerald-400 tracking-widest uppercase text-[11px]",

    wave:
      "bg-emerald-400",

    button:
      "from-emerald-500 to-teal-500",

    micGlow:
      "shadow-[0_0_40px_rgba(16,185,129,0.48),0_0_80px_rgba(20,184,166,0.28)]",
  },
}

function AssistantPreview() {
  const [theme, setTheme] = useState("dark")
  const current = themes[theme]

  return (
    <div className='flex items-center justify-center px-3 sm:px-4 py-10 sm:py-14'>

      <div className={`relative w-[280px] h-[450px] sm:w-[330px] sm:h-[500px] md:w-[380px] md:h-[550px] rounded-[32px] sm:rounded-[42px] overflow-hidden transition-all duration-500 ${current.bg} ${current.cardBorder} shadow-[0_8px_32px_rgba(0,0,0,0.18),0_32px_80px_rgba(0,0,0,0.22)]`}>

        <div className={`absolute inset-0 ${current.overlay}`} />

        {/* Theme Switcher */}
        <div className='absolute top-4 right-4 sm:top-5 sm:right-5 z-30 flex items-center gap-2'>

          <button
            onClick={() => setTheme("dark")}
            className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#080d1f] border transition-all duration-200 cursor-pointer ${
              theme === "dark" ? "border-violet-400 scale-110 shadow-[0_0_8px_rgba(139,92,246,0.6)]" : "border-white/20"
            }`}
          />

          <button
            onClick={() => setTheme("light")}
            className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white border transition-all duration-200 cursor-pointer ${
              theme === "light" ? "border-blue-400 scale-110 shadow-[0_0_8px_rgba(59,130,246,0.5)]" : "border-gray-300"
            }`}
          />

          <button
            onClick={() => setTheme("glass")}
            className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-gradient-to-br from-white/80 to-white/20 border transition-all duration-200 cursor-pointer ${
              theme === "glass" ? "border-white scale-110 shadow-[0_0_8px_rgba(255,255,255,0.4)]" : "border-white/20"
            }`}
          />

          <button
            onClick={() => setTheme("neon")}
            className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 border transition-all duration-200 cursor-pointer ${
              theme === "neon" ? "border-emerald-300 scale-110 shadow-[0_0_8px_rgba(16,185,129,0.6)]" : "border-transparent"
            }`}
          />

        </div>

        {/* Main Content */}
        <div className='relative z-20 flex flex-col items-center justify-between h-full px-5 py-6 sm:px-7 sm:py-8'>

          {/* Orb */}
          <div className='relative mt-1'>
            <div className={`absolute inset-0 scale-[1.9] rounded-full blur-[70px] bg-gradient-to-r ${current.orb} opacity-45`} />
            <div className={`relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full bg-gradient-to-br ${current.orb} animate-pulse`} />
          </div>

          {/* Text */}
          <div className='text-center'>
            <h2 className={`text-[20px] sm:text-[26px] md:text-[30px] font-semibold leading-tight ${current.text}`}>
              Hello! I'm Shifra AI
            </h2>

            <p className={`mt-3 text-[13px] sm:text-[14px] md:text-[15px] leading-6 sm:leading-7 max-w-[260px] mx-auto ${current.sub}`}>
              Your smart voice assistant.
              <br />
              Ask anything about your website.
            </p>

            {/* Status + Wave */}
            <div className='mt-6 sm:mt-8'>
              <p className={`font-semibold ${current.listening}`}>Listening...</p>

              <div className='flex items-end justify-center gap-[5px] mt-3 sm:mt-4'>
                <span className={`w-[4px] h-3 rounded-full ${current.wave} animate-[pulse_1.2s_ease-in-out_0s_infinite]`} />
                <span className={`w-[4px] h-6 rounded-full ${current.wave} animate-[pulse_1.2s_ease-in-out_0.15s_infinite]`} />
                <span className={`w-[4px] h-2 rounded-full ${current.wave} animate-[pulse_1.2s_ease-in-out_0.3s_infinite]`} />
                <span className={`w-[4px] h-7 rounded-full ${current.wave} animate-[pulse_1.2s_ease-in-out_0.1s_infinite]`} />
                <span className={`w-[4px] h-4 rounded-full ${current.wave} animate-[pulse_1.2s_ease-in-out_0.2s_infinite]`} />
                <span className={`w-[4px] h-2 rounded-full ${current.wave} animate-[pulse_1.2s_ease-in-out_0.05s_infinite]`} />
              </div>
            </div>
          </div>

          {/* Mic Button */}
          <div className='relative mb-1'>
            <div className={`absolute inset-0 rounded-full blur-2xl opacity-55 bg-gradient-to-r ${current.button}`} />
            <button className={`relative w-14 h-14 sm:w-16 sm:h-16 md:w-[72px] md:h-[72px] rounded-full bg-gradient-to-br ${current.button} ${current.micGlow} flex items-center justify-center transition-transform duration-200 hover:scale-105 active:scale-95`}>
              <CiMicrophoneOn className="text-white/90" size={26} />
            </button>
          </div>

        </div>
      </div>

    </div>
  )
}

export default AssistantPreview
