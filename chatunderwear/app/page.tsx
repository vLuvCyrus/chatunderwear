'use client';
import { FormEvent, useEffect, useRef, useState } from 'react';
type Message = { role: 'user' | 'assistant'; content: string };
const starter: Message[] = [{ role: 'assistant', content: "Yo. I'm ChatUnderwear. Your AI, your rules. What's on your mind?" }];
export default function Home() {
  const [messages, setMessages] = useState<Message[]>(starter);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState<'demo' | 'live'>('demo');
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, busy]);
  useEffect(() => {
    try { const saved = localStorage.getItem('cu-messages'); if (saved) setMessages(JSON.parse(saved)); } catch {}
  }, []);
  useEffect(() => { try { localStorage.setItem('cu-messages', JSON.stringify(messages)); } catch {} }, [messages]);
  async function send(e: FormEvent) {
    e.preventDefault(); const text = input.trim(); if (!text || busy) return;
    const next = [...messages, { role: 'user' as const, content: text }];
    setMessages(next); setInput(''); setBusy(true);
    try {
      const res = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: next.slice(-20) }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');
      setMessages([...next, { role: 'assistant', content: data.reply }]);
      setMode(data.mode === 'live' ? 'live' : 'demo');
    } catch (err) {
      setMessages([...next, { role: 'assistant', content: `I couldn't reach the AI: ${err instanceof Error ? err.message : 'Unknown error'}. Add your API key to enable live replies.` }]);
    } finally { setBusy(false); }
  }
  function clearChat() { setMessages(starter); try { localStorage.removeItem('cu-messages'); } catch {} }
  return <main className="shell">
    <aside className="sidebar"><div className="brand"><div className="brand-icon">CU</div><div><b>CHATUNDERWEAR</b><small>YOUR AI. YOUR RULES.</small></div></div>
      <button className="new-chat" onClick={clearChat}>＋ <span>New chat</span></button>
      <div className="side-label">SYSTEM STATUS</div><div className="status"><i/> {mode === 'live' ? 'AI ONLINE' : 'DEMO MODE'}</div>
      <div className="side-bottom"><span>BUILT DIFFERENT.</span><small>v1.0 · BRO EDITION</small></div>
    </aside>
    <section className="chat-area"><header><div className="mobile-brand">CU <b>CHATUNDERWEAR</b></div><div className="model"><span className="pulse"/> {mode === 'live' ? 'OPENAI CONNECTED' : 'LOCAL DEMO'}</div></header>
      <div className="conversation">{messages.length === 1 && <div className="hero"><div className="orb"><span>CU</span></div><p className="eyebrow">THE NEXT GENERATION OF CHAOS</p><h1>What's good,<br/><em>human.</em></h1><p className="sub">Ask anything. Build anything. Let's get weird.</p><div className="suggestions">{['Explain something complicated','Write me a fire caption','Help me build an app'].map(s => <button key={s} onClick={() => setInput(s)}>{s} <span>↗</span></button>)}</div></div>}
        <div className="messages">{messages.slice(messages.length === 1 ? 1 : 0).map((m,i)=><div className={`message ${m.role}`} key={i}><div className="avatar">{m.role === 'user' ? 'YOU' : 'CU'}</div><div className="bubble"><div className="who">{m.role === 'user' ? 'YOU' : 'CHATUNDERWEAR'}</div><p>{m.content}</p></div></div>)}{busy && <div className="message assistant"><div className="avatar">CU</div><div className="bubble"><div className="who">CHATUNDERWEAR</div><p className="typing">Thinking<span>.</span><span>.</span><span>.</span></p></div></div>}<div ref={endRef}/></div>
      </div>
      <form className="composer" onSubmit={send}><div className="input-wrap"><textarea value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault(); void send(e as unknown as FormEvent);}}} placeholder="Message ChatUnderwear..." rows={1}/><button className="send" type="submit" disabled={busy || !input.trim()}>↑</button></div><p>AI can make mistakes. Keep it curious, keep it cyber.</p></form>
    </section>
  </main>;
}
