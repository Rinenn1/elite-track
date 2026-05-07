'use client'

import { useState } from 'react'
import type { Athlete } from '@/types/athlete'

interface AthleteFormProps {
  athlete?: Athlete
}

export default function AthleteForm({ athlete }: AthleteFormProps) {
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const isEdit = Boolean(athlete)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSaving(true)
    setMessage('')

    const form = new FormData(e.currentTarget)
    const data = {
      name: form.get('name'),
      nickname: form.get('nickname') || null,
      dateOfBirth: form.get('dateOfBirth'),
      placeOfBirth: form.get('placeOfBirth'),
      nationality: form.get('nationality'),
      countryCode: form.get('countryCode'),
      sport: form.get('sport'),
      events: (form.get('events') as string).split(',').map(s => s.trim()).filter(Boolean),
      status: form.get('status'),
      coach: form.get('coach'),
      club: form.get('club'),
      bio: form.get('bio'),
    }

    // TODO: Replace with real API call
    // const apiUrl = process.env.NEXT_PUBLIC_API_URL
    // const method = isEdit ? 'PUT' : 'POST'
    // const url = isEdit ? `${apiUrl}/athletes/${athlete.slug}` : `${apiUrl}/athletes`
    // const token = localStorage.getItem('admin_token')
    // const res = await fetch(url, {
    //   method,
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${token}`,
    //   },
    //   body: JSON.stringify(data),
    // })
    // if (res.ok) {
    //   setMessage(isEdit ? 'Athlete updated successfully.' : 'Athlete added successfully.')
    // } else {
    //   setMessage('Error saving athlete. Check backend connection.')
    // }

    await new Promise(r => setTimeout(r, 500))
    setMessage('Backend not connected. Wire up NEXT_PUBLIC_API_URL to save athletes.')
    setSaving(false)
  }

  const inputClass = 'w-full px-3 py-2 text-sm rounded-lg border border-border bg-bg-surface text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors'
  const labelClass = 'block text-xs font-medium text-text-secondary mb-1.5'

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={labelClass} htmlFor="name">Full Name *</label>
          <input id="name" name="name" type="text" required defaultValue={athlete?.name} className={inputClass} placeholder="Usain St. Leo Bolt" />
        </div>
        <div>
          <label className={labelClass} htmlFor="nickname">Nickname</label>
          <input id="nickname" name="nickname" type="text" defaultValue={athlete?.nickname ?? ''} className={inputClass} placeholder="Lightning Bolt" />
        </div>
        <div>
          <label className={labelClass} htmlFor="dateOfBirth">Date of Birth *</label>
          <input id="dateOfBirth" name="dateOfBirth" type="date" required defaultValue={athlete?.dateOfBirth} className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="countryCode">Country Code *</label>
          <input id="countryCode" name="countryCode" type="text" required maxLength={2} defaultValue={athlete?.countryCode} className={inputClass} placeholder="JM" />
        </div>
        <div>
          <label className={labelClass} htmlFor="nationality">Nationality *</label>
          <input id="nationality" name="nationality" type="text" required defaultValue={athlete?.nationality} className={inputClass} placeholder="Jamaican" />
        </div>
        <div>
          <label className={labelClass} htmlFor="placeOfBirth">Place of Birth</label>
          <input id="placeOfBirth" name="placeOfBirth" type="text" defaultValue={athlete?.placeOfBirth} className={inputClass} placeholder="Kingston, Jamaica" />
        </div>
        <div>
          <label className={labelClass} htmlFor="sport">Sport *</label>
          <input id="sport" name="sport" type="text" required defaultValue={athlete?.sport ?? 'Track & Field'} className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="events">Events (comma-separated) *</label>
          <input id="events" name="events" type="text" required defaultValue={athlete?.events.join(', ')} className={inputClass} placeholder="100m, 200m, 4x100m Relay" />
        </div>
        <div>
          <label className={labelClass} htmlFor="status">Status *</label>
          <select id="status" name="status" required defaultValue={athlete?.status ?? 'active'} className={inputClass}>
            <option value="active">Active</option>
            <option value="retired">Retired</option>
            <option value="deceased">Deceased</option>
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="coach">Coach</label>
          <input id="coach" name="coach" type="text" defaultValue={athlete?.coach} className={inputClass} />
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="club">Club / Team</label>
        <input id="club" name="club" type="text" defaultValue={athlete?.club} className={inputClass} />
      </div>

      <div>
        <label className={labelClass} htmlFor="bio">Biography</label>
        <textarea id="bio" name="bio" rows={6} defaultValue={athlete?.bio} className={inputClass} placeholder="Career biography..." />
      </div>

      {message && (
        <p className="text-sm text-amber-400 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-2">
          {message}
        </p>
      )}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={saving}
          className="px-5 py-2.5 rounded-lg bg-accent hover:bg-accent-hover disabled:opacity-50 text-white text-sm font-medium transition-colors"
        >
          {saving ? 'Saving...' : isEdit ? 'Update Athlete' : 'Add Athlete'}
        </button>
        <a
          href="/admin/athletes"
          className="px-5 py-2.5 rounded-lg border border-border bg-bg-surface hover:bg-bg-elevated text-text-primary text-sm font-medium transition-colors"
        >
          Cancel
        </a>
      </div>
    </form>
  )
}
