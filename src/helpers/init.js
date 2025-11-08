import { app, auth, db, storage } from '../firebaseConfig'
import { signInAnonymously } from 'firebase/auth'

export function initFirebase(){ /* firebase already initialized in firebaseConfig */ }

export async function signInAnonymouslyIfNeeded(){
  try{ await signInAnonymously(auth) }catch(e){ /* ignore */ }
}

export { auth, db, storage }
