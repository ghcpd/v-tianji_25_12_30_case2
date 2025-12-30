import { useState, useEffect } from 'react'
import { processData, transform } from './utils/helpers'
import ItemList from './components/ItemList'
import ControlPanel from './components/ControlPanel'
import './App.css'

function App() {
  const [state, setState] = useState({ items: [], mode: 1, lastUpdate: null })
  const [temp, setTemp] = useState(null)

  useEffect(() => {
    const stored = localStorage.getItem('appData')
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        setState(prev => ({ ...prev, items: parsed.items || [] }))
      } catch (e) {
        console.log(e)
      }
    }
  }, [])

  useEffect(() => {
    if (state.items.length > 0) {
      localStorage.setItem('appData', JSON.stringify({ items: state.items }))
    }
  }, [state.items])

  const handleAction = (type, payload) => {
    if (type === 'add') {
      const processed = processData(payload)
      setState(prev => ({
        ...prev,
        items: [...prev.items, processed],
        lastUpdate: Date.now()
      }))
    } else if (type === 'remove') {
      setState(prev => ({
        ...prev,
        items: prev.items.filter((_, idx) => idx !== payload)
      }))
    } else if (type === 'toggle') {
      setState(prev => ({
        ...prev,
        items: prev.items.map((item, idx) =>
          idx === payload ? transform(item) : item
        )
      }))
    } else if (type === 'mode') {
      setState(prev => ({ ...prev, mode: payload }))
    }
  }

  const filteredItems = state.items.filter(item => {
    if (state.mode === 1) return true
    if (state.mode === 2) return !item.status
    return item.status
  })

  return (
    <div className="container">
      <header>
        <h1>Task Manager</h1>
        <div className="meta">
          <span>{filteredItems.length} items</span>
          {state.lastUpdate && (
            <span className="timestamp">{new Date(state.lastUpdate).toLocaleTimeString()}</span>
          )}
        </div>
      </header>
      <ControlPanel onAction={handleAction} currentMode={state.mode} />
      <ItemList
        items={filteredItems}
        onAction={handleAction}
        temp={temp}
        setTemp={setTemp}
      />
    </div>
  )
}

export default App

