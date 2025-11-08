import React, {useState} from 'react'
import { auth } from '../helpers/init'
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from 'firebase/auth'

const provider = new GoogleAuthProvider()

export default function Auth(){
  const [email,setEmail]=useState(''); const [pass,setPass]=useState(''); const [mode,setMode]=useState('login'); const [msg,setMsg]=useState('')

  async function submit(e){ e.preventDefault(); try{ if(mode==='login') await signInWithEmailAndPassword(auth,email,pass); else await createUserWithEmailAndPassword(auth,email,pass); setMsg('Success') }catch(err){ setMsg(err.message) } }

  return (
    <div style={{display:'flex',alignItems:'center',gap:12}}>
      <form onSubmit={submit} style={{display:'flex',gap:8,alignItems:'center'}}>
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input placeholder="Password" type="password" value={pass} onChange={e=>setPass(e.target.value)} />
        <button>{mode==='login'?'Login':'Sign up'}</button>
      </form>
      <div style={{display:'flex',flexDirection:'column',gap:6}}>
        <button onClick={()=>signInWithPopup(auth, provider).catch(e=>setMsg(e.message))}>Sign in with Google</button>
        <button onClick={()=>{ setMode(mode==='login'?'signup':'login') }}>{mode==='login'?'Switch to Sign up':'Switch to Login'}</button>
      </div>
      <div style={{fontSize:12,color:'#94a3b8'}}>{msg}</div>
    </div>
  )
}
