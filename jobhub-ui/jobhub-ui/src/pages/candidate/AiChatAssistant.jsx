import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../../context/AuthContext'
import { api } from '../../lib/api'
import { useApi } from '../../lib/useApi'
import { chatHistory as mockHistory, chatPrompts as candidatePrompts } from '../../data/mock'

export default function AiChatAssistant({ role = 'candidate' }) {
  const { user } = useAuth()
  const isRecruiter = role === 'recruiter'
  const prompts = isRecruiter
    ? [
        { label: 'Improve my job description' },
        { label: 'Suggest interview questions for this role' },
        { label: 'Summarize candidate strengths' },
        { label: 'Find candidates for an open position' },
      ]
    : candidatePrompts

  // GET ENDPOINTS.chatHistory -> [{ id, icon, title }]   (left "Recent Conversations" list)
  const { data: history } = useApi('chatHistory', mockHistory)

  const [activeChat, setActiveChat] = useState(null)
  const [messages, setMessages] = useState([]) // [{ role:'user'|'assistant', text, jobs? }]
  const [input, setInput] = useState('')
  const [attachment, setAttachment] = useState(null)
  const [typing, setTyping] = useState(false)
  const endRef = useRef(null)

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }) }, [messages, typing])

  const newChat = () => { setMessages([]); setInput(''); setActiveChat(null) }

  const openChat = async (id) => {
    setActiveChat(id)
    try { setMessages(await api.get('chatMessages', { params: { id } })) }
    catch (error) { setMessages([{ role: 'assistant', text: `Could not load this conversation: ${error.message}` }]) }
  }

  // POST ENDPOINTS.chatSend body: { conversationId, message } -> { conversationId, response }
  const send = async (e) => {
    e.preventDefault()
    const text = input.trim()
    if ((!text && !attachment) || typing) return
    const messageText = text || 'Please help me understand this attachment.'
    setMessages((m) => [...m, { role: 'user', text: messageText, attachment: attachment?.name }])
    setInput('')
    const selectedFile = attachment
    setAttachment(null)
    setTyping(true)
    try {
      const res = await api.send(selectedFile ? 'chatUpload' : 'chatSend', { method: 'POST', body: { conversationId: activeChat, message: messageText, file: selectedFile } })
      if (res.__mock) {
        await new Promise((r) => setTimeout(r, 700))
        setMessages((m) => [...m, { role: 'assistant', text: 'The chat endpoint is not configured.' }])
      } else {
        if (res.conversationId) setActiveChat(res.conversationId)
        setMessages((m) => [...m, { role: 'assistant', text: res.response }])
      }
    } catch (err) {
      setMessages((m) => [...m, { role: 'assistant', text: 'Sorry — something went wrong: ' + err.message }])
    } finally {
      setTyping(false)
    }
  }

  return (
    <>
      <div className="flex flex-col w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 w-full min-h-[calc(100vh-4rem)]">
          <aside className="lg:col-span-3 bg-surface-container-low p-space-lg flex flex-col justify-between gap-space-xl">
            <div className="flex flex-col gap-space-lg">
              <button className="w-full flex items-center justify-center gap-space-sm px-space-md py-space-sm rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary transition-colors font-label-md text-label-md shadow-sm cursor-pointer" type="button" onClick={newChat}>
                <span className="material-symbols-outlined text-[18px]">add</span>
                <span>New Chat</span>
              </button>
              <div className="flex flex-col gap-space-xs">
                <span className="px-space-sm py-space-xs font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Recent Conversations</span>
                <div className="flex flex-col gap-space-xs" id="history-list">
                  {history.map((item, i) => (
                      <button key={item.id} type="button" onClick={() => openChat(item.id)} className={`history-item w-full text-left flex items-center gap-space-sm px-space-sm py-space-sm rounded-lg transition-colors cursor-pointer ${activeChat === item.id ? "bg-surface-container-high text-on-surface" : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"}`}>
                        <span className={`material-symbols-outlined text-[16px] shrink-0 ${activeChat === item.id ? "text-primary" : ""}`}>{item.icon}</span>
                        <span className="font-body-sm text-body-sm truncate">{item.title}</span>
                      </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="p-space-md rounded-xl bg-surface-container flex flex-col gap-space-xs">
              <div className="flex items-center justify-between">
                <span className="font-label-sm text-label-sm text-on-surface-variant">Profile Context</span>
                <span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-primary">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                  Active
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface truncate">{user?.fullName} · {isRecruiter ? 'Recruiter workspace' : 'Candidate profile'}</p>
            </div>
          </aside>
          <section className="lg:col-span-9 bg-surface-container-lowest flex flex-col justify-between p-space-xl gap-space-lg">
            <div className="flex flex-col gap-space-lg max-w-4xl w-full mx-auto">
              <div className="flex items-start justify-between gap-space-md">
                <div className="flex flex-col gap-space-xs">
                  <div className="flex items-center gap-space-sm">
                    <span className="material-symbols-outlined text-primary-container text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                    <h1 className="font-headline-md text-headline-md text-on-surface">JOBHUB AI</h1>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant">{isRecruiter ? 'How can I help with your hiring today?' : 'How can I help you today?'}</p>
                </div>
                <span className="px-space-sm py-space-xs rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">{isRecruiter ? 'Hiring Intelligence' : 'Career Intelligence'}</span>
              </div>
              <div className="flex flex-wrap gap-space-sm">
                {prompts.map((item, i) => (
                    <button key={item.label} className="prompt-chip px-space-md py-space-xs rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors font-label-md text-label-md cursor-pointer" type="button" onClick={() => setInput(item.label)}>{item.label}</button>
                ))}
              </div>
              <div className="flex flex-col gap-space-lg pt-space-md">
{messages.map((m, i) =>
  m.role === 'user' ? (
    <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex justify-end">
      <div className="max-w-xl bg-surface-container-high text-on-surface px-space-md py-space-sm rounded-xl shadow-sm">
        <p className="font-body-md text-body-md">{m.text}</p>
        {m.attachment && <p className="mt-space-xs text-body-sm text-on-surface-variant">Attached: {m.attachment}</p>}
      </div>
    </motion.div>
  ) : (
    <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-start gap-space-md">
      <div className="w-8 h-8 rounded-full bg-primary-container/15 flex items-center justify-center shrink-0">
        <span className="material-symbols-outlined text-primary-container text-[18px]">auto_awesome</span>
      </div>
      <div className="flex flex-col gap-space-md flex-1 min-w-0">
        <div className="bg-surface-container text-on-surface px-space-md py-space-md rounded-xl shadow-sm">
          <p className="font-body-md text-body-md whitespace-pre-wrap">{m.text}</p>
        </div>
        {m.jobs?.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
            {m.jobs.map((j, k) => (
              <div key={k} className="bg-surface-container hover:bg-surface-container-high transition-colors p-space-md rounded-xl flex flex-col justify-between gap-space-sm shadow-sm cursor-pointer">
                <div className="flex items-start justify-between gap-space-sm">
                  <div className="flex flex-col min-w-0">
                    <span className="font-label-sm text-label-sm text-on-surface-variant">{j.company}</span>
                    <h3 className="font-title-md text-title-md text-on-surface truncate">{j.title}</h3>
                  </div>
                  <span className="px-space-sm py-space-xs rounded-full bg-primary-container/15 text-primary font-label-sm text-label-sm shrink-0">{j.match}</span>
                </div>
                <div className="flex items-center gap-space-sm text-on-surface-variant font-body-sm text-body-sm">
                  <span>{j.location}</span>
                  <span>·</span>
                  <span>{j.skills}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  ),
)}
{typing && (
  <div className="flex items-center gap-space-sm text-on-surface-variant font-body-sm text-body-sm">
    <span className="material-symbols-outlined text-primary-container text-[18px] animate-pulse">auto_awesome</span>
    Thinking...
  </div>
)}
<div ref={endRef} />
              </div>
            </div>
            <form className="max-w-4xl w-full mx-auto" onSubmit={send}>
              {attachment && <div className="mb-space-sm flex items-center justify-between rounded-lg bg-surface-container px-space-md py-space-sm text-body-sm text-on-surface"><span>Attached: {attachment.name}</span><button type="button" onClick={() => setAttachment(null)} aria-label="Remove attachment" className="text-on-surface-variant">Remove</button></div>}
              <div className="flex items-center gap-space-sm bg-surface-container p-space-xs pl-space-md rounded-xl shadow-md">
                <label className="flex cursor-pointer items-center gap-1 rounded-lg px-space-sm py-space-sm text-on-surface-variant hover:bg-surface-container-high" title="Attach PDF, TXT, or MD file (up to 5 MB)">
                  <span className="material-symbols-outlined text-[20px]">attach_file</span>
                  <span className="sr-only">Attach file</span>
                  <input className="sr-only" type="file" accept=".pdf,.txt,.md,application/pdf,text/plain,text/markdown" onChange={(event) => { const file = event.target.files?.[0]; if (file && file.size > 5 * 1024 * 1024) { setMessages((m) => [...m, { role: 'assistant', text: 'Attachments must be 5 MB or smaller.' }]); event.target.value = ''; return } setAttachment(file || null) }} />
                </label>
                <input autoComplete="off" className="flex-1 bg-transparent text-on-surface placeholder-on-surface-variant font-body-md text-body-md focus:outline-none py-space-sm" placeholder={isRecruiter ? 'Ask JOBHUB AI about job descriptions, candidates, or interviews...' : 'Ask JOBHUB AI about roles, skill gaps, or job descriptions...'} type="text" value={input} onChange={(e) => setInput(e.target.value)} />
                <button className="flex items-center gap-space-xs px-space-md py-space-sm rounded-lg bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary transition-colors font-label-md text-label-md cursor-pointer shrink-0" type="submit">
                  <span>Send</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_upward</span>
                </button>
              </div>
              <p className="mt-space-xs px-space-xs text-xs text-on-surface-variant">PDF, TXT, or MD · up to 5 MB. Attachment text is sent to Google Gemini for this response and isn’t saved.</p>
            </form>
          </section>
        </div>
      </div>
    </>
  )
}
