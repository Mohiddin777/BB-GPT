import React, {useEffect} from 'react'
import Chat from './components/Chat'
import Auth from './components/Auth'
import { initFirebase, signInAnonymouslyIfNeeded } from './helpers/init'
import './styles.css'

export default function App(){
  useEffect(()=>{ initFirebase(); signInAnonymouslyIfNeeded(); }, [])
  return (
    <div className="app-root">
      <header className="topbar">
        <div className="brand">
          <img src="/assets/logo-512.png" alt="BB GPT" className="logo" />
          <div className="titles">
            <h1>BB GPT</h1>
            <div className="tag">Your AI coding & creative assistant</div>
          </div>
        </div>
        <Auth />
      </header>
      <main className="main">
        <Chat />
      </main>
      <footer className="foot">© BB GPT</footer>
    </div>
  )
}
