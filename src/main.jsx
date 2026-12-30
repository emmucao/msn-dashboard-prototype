import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App'

const trackPointer = (e) => document.documentElement.toggleAttribute('data-mouse', e.pointerType !== 'touch')
addEventListener('pointermove', trackPointer, { capture: true, passive: true })
addEventListener('pointerdown', trackPointer, { capture: true, passive: true })

ReactDOM.createRoot(document.getElementById('root')).render(<App />)