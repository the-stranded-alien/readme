import { useState } from 'react'
import { Plus, Trash2 } from '../icons'
import PickerDropdown from './PickerDropdown'
import { AI_PROMPT_ACTIONS } from '../aiPrompts'

export default function AiPromptSettings({ prompts, onChange }) {
  const [selectedId, setSelectedId] = useState(prompts[0]?.id || '')
  const selected = prompts.find(item => item.id === selectedId) || prompts[0]
  const update = patch => onChange(prompts.map(item => item.id === selected.id ? { ...item, ...patch } : item))
  const add = () => {
    const item = { id: `custom-${globalThis.crypto?.randomUUID?.() || Date.now().toString(36)}`, name: 'New prompt', action: 'write', instructions: '', builtin: false }
    onChange([...prompts, item])
    setSelectedId(item.id)
  }
  const remove = () => {
    const next = prompts.filter(item => item.id !== selected.id)
    onChange(next)
    setSelectedId(next[0]?.id || '')
  }

  if (!selected) return null
  return (
    <div className="ai-prompt-settings">
      <p className="settings-muted">Customize the instructions used by on-device AI. Create reusable prompts for writing, editing, summaries, or writing reviews. Prompts stay in your workspace and backups, and sync when workspace-data sync is enabled.</p>
      <div className="ai-prompt-toolbar">
        <PickerDropdown value={selected.id} options={prompts.map(item => ({ value: item.id, label: `${item.name}${item.builtin ? ' · built in' : ''}` }))} onChange={setSelectedId} label="Prompt to edit" className="ai-prompt-picker" />
        <button type="button" className="reader-chip" onClick={add}><Plus size={13} />New prompt</button>
      </div>
      <label className="settings-field ai-prompt-field">
        <span className="settings-toggle-text"><strong>Prompt name</strong><span>{selected.builtin ? 'You can rename this built-in prompt.' : 'Choose a name that makes this prompt easy to find.'}</span></span>
        <input value={selected.name} maxLength={80} onChange={event => update({ name: event.target.value })} aria-label="Prompt name" />
      </label>
      {!selected.builtin && <label className="settings-field ai-prompt-field">
        <span className="settings-toggle-text"><strong>Use for</strong><span>Select which AI action can use this prompt.</span></span>
        <PickerDropdown value={selected.action} options={AI_PROMPT_ACTIONS.map(action => ({ value: action.id, label: action.label }))} onChange={action => update({ action })} label="Prompt action" className="ai-prompt-picker" />
      </label>}
      <label className="templates-field ai-prompt-instructions">
        <span>Instructions</span>
        <textarea value={selected.instructions} maxLength={4000} rows={7} onChange={event => update({ instructions: event.target.value })} aria-label="Prompt instructions" placeholder="Tell the on-device AI what to do and what to preserve." />
      </label>
      <div className="ai-prompt-footer">
        <span className="settings-muted">{selected.builtin ? 'Built-in prompt · edits apply to the matching AI action' : 'Reusable prompt'}</span>
        {!selected.builtin && <button type="button" className="reader-chip danger" onClick={remove}><Trash2 size={13} />Delete prompt</button>}
      </div>
    </div>
  )
}
