import axios from 'axios';
import React, { useState } from 'react'
import { FiCopy, FiPlus, FiTrash2 } from 'react-icons/fi';
import { CLIENT_URL, ServerUrl } from '../App';
import toast from 'react-hot-toast';

const THEMES = ["light", "dark", "glass", "neon"];
const TONES  = ["friendly", "professional", "sales"];

function Builder({ user, setUser }) {

  const [editAssistant,       setEditAssistant]       = useState(!user?.isSetupComplete)
  const [assistantName,       setAssistantName]       = useState(user?.assistantName || "")
  const [businessName,        setBusinessName]        = useState(user?.businessName || "")
  const [businessType,        setBusinessType]        = useState(user?.businessType || "")
  const [businessDescription, setBusinessDescription] = useState(user?.businessDescription || "")
  const [theme,               setTheme]               = useState(user?.theme || "dark")
  const [tone,                setTone]                = useState(user?.tone || "friendly")
  const [geminiApiKey,        setGeminiApiKey]        = useState(user?.geminiApiKey || "")
  const [pages,               setPages]               = useState(user?.pages || [])
  const [pageName,            setPageName]            = useState("")
  const [pagePath,            setPagePath]            = useState("")
  const [pageKeywords,        setPageKeywords]        = useState("")
  const [loading,             setLoading]             = useState(false)

  const addPage = () => {
    if (!pageName || !pagePath) return;
    setPages([...pages, {
      name: pageName,
      path: pagePath,
      keywords: pageKeywords.split(",").map(k => k.trim()),
    }])
    setPageName(""); setPagePath(""); setPageKeywords("")
  }

  const removePage = (index) => setPages(pages.filter((_, i) => i !== index))

  const saveAssistant = async () => {
    setLoading(true)
    try {
      const res = await axios.post(
        ServerUrl + "/api/user/save-assistant",
        { assistantName, businessName, businessType, businessDescription, tone, theme, geminiApiKey, pages },
        { withCredentials: true }
      )
      setUser(res.data.user)
      setEditAssistant(false)
      toast.success("Assistant saved successfully")
    } catch (error) {
      toast.error("Failed to save assistant")
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  const remainingMessages = Math.max(0, (user?.requestLimit || 0) - (user?.totalMessages || 0))
  const remainingDays = user?.proExpiresAt
    ? Math.max(0, Math.ceil((new Date(user.proExpiresAt) - new Date()) / (1000 * 60 * 60 * 24)))
    : 0

  const embedCode = `<script src="${CLIENT_URL}/assistant.js" data-user-id="${user?._id}"></script>`

  const geminiStatusColor =
    user?.geminiStatus === "active"  ? "text-emerald-500" :
    user?.geminiStatus === "invalid" ? "text-red-500"     : "text-amber-500"

  const inputCls = "w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 transition-all"
  const cardCls  = "bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6"
  const gradBtn  = "bg-gradient-to-r from-violet-500 to-emerald-400 text-white font-medium hover:opacity-90 hover:scale-[1.01] transition-all duration-200 cursor-pointer"

  return (
    <div className='min-h-screen bg-slate-50 px-4 py-8'>
      <div className='max-w-4xl mx-auto'>

        {/* Header */}
        <div className='mb-8'>
          <h2 className='text-2xl font-bold text-slate-900 tracking-tight'>Assistant Builder</h2>
          <p className='text-slate-400 mt-1 text-sm'>Customize your virtual assistant.</p>
        </div>

        {/* ── Overview card ── */}
        {user.isSetupComplete && !editAssistant && (
          <div className={`${cardCls} mb-6`}>

            <p className='text-xs text-slate-400 uppercase tracking-widest'>Assistant</p>
            <h2 className='text-2xl font-bold text-slate-900 mt-1.5'>{user.assistantName}</h2>
            <p className='text-slate-400 text-sm mt-2'>Your assistant is ready to use on your website.</p>

            {/* Stats */}
            <div className='grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5'>
              <div className='rounded-xl border border-slate-100 bg-slate-50 p-4'>
                <p className='text-xs text-slate-400 uppercase tracking-widest'>Current Plan</p>
                <h2 className='text-xl font-bold text-slate-900 mt-1.5 capitalize'>{user?.plan}</h2>
              </div>
              <div className='rounded-xl border border-slate-100 bg-slate-50 p-4'>
                <p className='text-xs text-slate-400 uppercase tracking-widest'>Gemini Status</p>
                <h2 className={`text-xl font-bold mt-1.5 capitalize ${geminiStatusColor}`}>{user?.geminiStatus}</h2>
              </div>
              <div className='rounded-xl border border-slate-100 bg-slate-50 p-4'>
                <p className='text-xs text-slate-400 uppercase tracking-widest'>{user?.plan === "free" ? "Messages Left" : "Plan Expiry"}</p>
                <h2 className='text-xl font-bold text-slate-900 mt-1.5'>{user?.plan === "free" ? remainingMessages : `${remainingDays} Days`}</h2>
              </div>
            </div>

            {/* Embed instructions */}
            <div className='mt-6'>
              <div className='rounded-xl bg-amber-50 border border-amber-200 p-4'>
                <p className='text-sm font-semibold text-amber-900'>Where to paste this script?</p>
                <p className='text-sm text-amber-700 mt-2 leading-6'>
                  Paste this script before the closing{" "}
                  <span className='font-semibold'>{"</body>"}</span>{" "}
                  tag of your website HTML file.
                </p>
                <pre className='mt-3 bg-[#0b1020] text-emerald-400 rounded-xl p-4 text-xs font-mono overflow-x-auto leading-6'>
{`<body>

  Your Website Content

  <script src="${CLIENT_URL}/assistant.js" data-user-id="${user?._id}"></script>

</body>`}
                </pre>
              </div>

              <p className='text-xs font-semibold text-slate-700 uppercase tracking-widest mt-5 mb-2'>Embed Code</p>
              <div className='relative'>
                <textarea
                  readOnly
                  value={embedCode}
                  className='w-full h-20 bg-[#0b1020] text-emerald-400 rounded-xl p-4 text-sm font-mono resize-none outline-none'
                />
                <button
                  onClick={() => { navigator.clipboard.writeText(embedCode); toast.success("Copied") }}
                  className='absolute top-3 right-3 w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors'
                >
                  <FiCopy size={14} />
                </button>
              </div>
            </div>

            <button
              onClick={() => setEditAssistant(true)}
              className={`mt-6 h-11 px-6 rounded-xl text-sm ${gradBtn}`}
            >
              Edit Assistant
            </button>

          </div>
        )}

        {/* ── Edit / Create form ── */}
        {editAssistant && (
          <div className='space-y-5'>

            {/* Basic Info */}
            <div className={cardCls}>
              <h2 className='text-base font-semibold text-slate-900 mb-4'>Basic Information</h2>
              <div className='space-y-3'>
                <input type="text" placeholder="Assistant Name"    className={inputCls} value={assistantName}       onChange={e => setAssistantName(e.target.value)} />
                <input type="text" placeholder="Business Name"     className={inputCls} value={businessName}        onChange={e => setBusinessName(e.target.value)} />
                <input type="text" placeholder="Business Type"     className={inputCls} value={businessType}        onChange={e => setBusinessType(e.target.value)} />
                <textarea rows={4}  placeholder="Business Description" className={`${inputCls} resize-none`} value={businessDescription} onChange={e => setBusinessDescription(e.target.value)} />
              </div>
            </div>

            {/* Appearance */}
            <div className={cardCls}>
              <h2 className='text-base font-semibold text-slate-900 mb-4'>Appearance</h2>

              <div>
                <label className='text-xs text-slate-400 uppercase tracking-widest mb-3 block'>Theme</label>
                <div className='grid grid-cols-2 sm:grid-cols-4 gap-2.5'>
                  {THEMES.map(item => (
                    <button
                      key={item}
                      onClick={() => setTheme(item)}
                      className={`py-2.5 rounded-xl border-2 text-sm capitalize font-medium transition-all duration-150 ${
                        theme === item
                          ? "border-violet-500 bg-violet-50 text-violet-700"
                          : "border-slate-200 text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className='mt-5'>
                <label className='text-xs text-slate-400 uppercase tracking-widest mb-3 block'>Assistant Tone</label>
                <div className='grid grid-cols-2 sm:grid-cols-3 gap-2.5'>
                  {TONES.map(item => (
                    <button
                      key={item}
                      onClick={() => setTone(item)}
                      className={`py-2.5 rounded-xl border-2 text-sm capitalize font-medium transition-all duration-150 ${
                        tone === item
                          ? "border-violet-500 bg-violet-50 text-violet-700"
                          : "border-slate-200 text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Gemini API Key */}
            <div className={cardCls}>
              <div className='flex items-center justify-between mb-4 gap-4 flex-wrap'>
                <div>
                  <h2 className='text-base font-semibold text-slate-900'>Gemini API Key</h2>
                  <p className='text-xs text-slate-400 mt-0.5'>Add your Gemini API key to power your assistant.</p>
                </div>
                <a
                  href="https://aistudio.google.com/app/apikey"
                  target='_blank'
                  rel='noopener noreferrer'
                  className={`px-4 py-2 rounded-xl text-sm ${gradBtn}`}
                >
                  Get API Key
                </a>
              </div>
              <input
                type="password"
                placeholder="AIza..."
                className={inputCls}
                value={geminiApiKey}
                onChange={e => setGeminiApiKey(e.target.value)}
              />
              <p className='text-xs text-slate-400 mt-3 leading-5'>
                Your API key is securely stored and only used for generating AI responses.
              </p>
            </div>

            {/* Navigation Pages */}
            <div className={cardCls}>
              <div className='flex items-center justify-between mb-4 flex-wrap gap-3'>
                <div>
                  <h2 className='text-base font-semibold text-slate-900'>Navigation Pages</h2>
                  <p className='text-xs text-slate-400 mt-0.5'>Assistant can redirect users to these pages.</p>
                </div>
                <button
                  onClick={addPage}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm ${gradBtn}`}
                >
                  <FiPlus size={14} /> Add
                </button>
              </div>

              <div className='grid grid-cols-1 sm:grid-cols-3 gap-2.5'>
                <input type="text" placeholder='Page Name'    className={inputCls} value={pageName}     onChange={e => setPageName(e.target.value)} />
                <input type="text" placeholder='/pricing'     className={inputCls} value={pagePath}     onChange={e => setPagePath(e.target.value)} />
                <input type="text" placeholder='Keywords'     className={inputCls} value={pageKeywords} onChange={e => setPageKeywords(e.target.value)} />
              </div>

              {pages.length > 0 && (
                <div className='mt-4 space-y-2.5'>
                  {pages.map((page, index) => (
                    <div
                      key={index}
                      className='flex items-center justify-between border border-slate-100 rounded-xl px-4 py-3 bg-slate-50'
                    >
                      <div>
                        <p className='text-sm font-medium text-slate-800'>{page.name}</p>
                        <p className='text-xs text-slate-400 mt-0.5'>{page.path}</p>
                      </div>
                      <button
                        onClick={() => removePage(index)}
                        className='p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all duration-150'
                      >
                        <FiTrash2 size={15} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Save */}
            <button
              onClick={saveAssistant}
              disabled={loading || !assistantName || !businessName || !businessType || !businessDescription || !geminiApiKey}
              className={`w-full h-13 rounded-xl text-sm font-semibold ${gradBtn} disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100`}
            >
              {loading ? "Saving..." : user.isSetupComplete ? "Update Assistant" : "Save Assistant"}
            </button>

          </div>
        )}

      </div>
    </div>
  )
}

export default Builder
