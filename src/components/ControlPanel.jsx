import { useState } from 'react'

const ControlPanel = ({ onAction, currentMode }) => {
  const [input, setInput] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (input.trim()) {
      onAction('add', input.trim())
      setInput('')
    }
  }

  const modes = [
    { value: 1, label: 'All' },
    { value: 2, label: 'Active' },
    { value: 3, label: 'Done' }
  ]

  return (
    <div className="control-panel">
      <form onSubmit={handleSubmit} className="input-form">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter new item"
          className="input-field"
        />
        <button type="submit" className="submit-btn">
          Add
        </button>
      </form>
      <div className="mode-selector">
        {modes.map(mode => (
          <button
            key={mode.value}
            className={`mode-btn ${currentMode === mode.value ? 'active' : ''}`}
            onClick={() => onAction('mode', mode.value)}
          >
            {mode.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default ControlPanel

