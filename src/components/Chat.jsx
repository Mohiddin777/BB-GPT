import React, {useState, useRef, useEffect} from 'react'
import { v4 as uuidv4 } from 'uuid'
import { db, storage, auth } from '../helpers/init'
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore'
import { ref, uploadString, getDownloadURL } from 'firebase/storage'

export default function Chat(){
  const [messages,setMessages]=useState([])
  const [input,setInput]=useState('')
  const [loading,setLoading]=useState(false)
  const fileRef = useRef()

  useEffect(()=>{
    try{
      const q = query(collection(db,'messages'), orderBy('ts','asc'))
      const unsub = onSnapshot(q, snap=>{
        const arr=[]; snap.forEach(d=>arr.push({id:d.id,...d.data()})); setMessages(arr)
      })
      return ()=>unsub()
    }catch(e){}
  },[])

  async function sendText(){
    if(!input.trim()) return
    const uid = auth.currentUser?.uid || 'anon'
    const text = input; setInput(''); setLoading(true)
    await addDoc(collection(db,'messages'), { uid, role:'user', text, ts: serverTimestamp() })
    try{
      const endpoint = window.__BBGPT_PROXY || '/api/chat'
      const resp = await fetch(endpoint, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ type:'text', text }) })
      const data = await resp.json()
      await addDoc(collection(db,'messages'), { uid:'assistant', role:'assistant', text: data.text||'No response', ts: serverTimestamp() })
    }catch(err){
      await addDoc(collection(db,'messages'), { uid:'assistant', role:'assistant', text: 'Error: '+err.message, ts: serverTimestamp() })
    }finally{ setLoading(false) }
  }

  async function uploadImage(e){
    const f = e.target.files[0]; if(!f) return
    const reader = new FileReader(); reader.onload = async ev=>{
      const dataUrl = ev.target.result; const uid = auth.currentUser?.uid || 'anon'
      // upload to storage
      const storageRef = ref(storage, `images/${uuidv4()}_${f.name}`)
      await uploadString(storageRef, dataUrl, 'data_url')
      const url = await getDownloadURL(storageRef)
      await addDoc(collection(db,'messages'), { uid, role:'user', type:'image', url, ts: serverTimestamp() })
      // send to AI endpoint
      try{
        const endpoint = window.__BBGPT_PROXY || '/api/chat'
        const resp = await fetch(endpoint, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ type:'image', dataUrl }) })
        const data = await resp.json()
        await addDoc(collection(db,'messages'), { uid:'assistant', role:'assistant', text: data.text||'No response', ts: serverTimestamp() })
      }catch(err){
        await addDoc(collection(db,'messages'), { uid:'assistant', role:'assistant', text: 'Error: '+err.message, ts: serverTimestamp() })
      }
    }
    reader.readAsDataURL(f); fileRef.current.value = null
  }

  return (
    <div className="chat-card">
      <div className="messages">
        {messages.map(m=>(
          <div key={m.id} className={"msg "+(m.role==='user'?'user':'assistant')}>
            {m.type==='image'? <img src={m.url} alt="img" style={{maxWidth:300,borderRadius:8}} /> : <pre style={{whiteSpace:'pre-wrap'}}>{m.text}</pre>}
          </div>
        ))}
        {loading && <div className="small">Thinking...</div>}
      </div>
      <div className="controls">
        <input type="text" placeholder="Type your message..." value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{ if(e.key==='Enter') sendText() }} />
        <input ref={fileRef} type="file" accept="image/*" onChange={uploadImage} />
        <button onClick={sendText} disabled={loading}>Send</button>
      </div>
    </div>
  )
}
