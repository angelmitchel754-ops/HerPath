import { useState } from 'react'
import "./PlanSessionModal.css";

export default function PlanSessionModal({ mentorshipId, menteeName, onClose, onCreated }) {
  const [form, setForm] = useState({
    title: 'Mentorship Session',
    agenda: '',
    date: '',
    time: '16:00',
    duration_minutes: 60,
    meeting_link: '' // leave empty = auto Jitsi
  })
  const [saving, setSaving] = useState(false)

  const submit = async () => {
    if (!form.date) {
      alert("Please pick a date first 📅")
      return
    }
    setSaving(true)
    try {
      const token = localStorage.getItem('access')
      const res = await fetch('/api/mentor/sessions/propose/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ mentorship_id: mentorshipId, ...form })
      })
      const data = await res.json()
      if (res.ok) {
        alert('Session proposed! Mentee will confirm. ✅')
        onCreated(data)
        onClose()
      } else {
        alert(data.error || 'Failed to propose session')
      }
    } catch (err) {
      alert("Could not connect to server")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md">
        <h2 className="text-xl font-bold">📅 Plan Session with {menteeName}</h2>
        <p className="text-sm text-gray-500 mb-4">Mentee will confirm or suggest another time.</p>

        <input className="w-full border rounded-lg p-2 mb-2" placeholder="Session Title e.g. CV Review" value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
        <textarea className="w-full border rounded-lg p-2 mb-2" placeholder="Agenda: What will you talk about?" value={form.agenda} onChange={e => setForm({...form, agenda: e.target.value})} />

        <div className="flex gap-2 mb-2">
          <input type="date" className="flex-1 border rounded-lg p-2" value={form.date} onChange={e => setForm({...form, date: e.target.value})} />
          <input type="time" className="flex-1 border rounded-lg p-2" value={form.time} onChange={e => setForm({...form, time: e.target.value})} />
        </div>

        <select className="w-full border rounded-lg p-2 mb-2" value={form.duration_minutes} onChange={e => setForm({...form, duration_minutes: e.target.value})}>
          <option value={30}>30 minutes</option>
          <option value={60}>60 minutes</option>
          <option value={90}>90 minutes</option>
        </select>

        <input className="w-full border rounded-lg p-2 mb-4" placeholder="Google Meet / Zoom link (optional - auto Jitsi if empty)" value={form.meeting_link} onChange={e => setForm({...form, meeting_link: e.target.value})} />

        <div className="flex gap-2">
          <button onClick={onClose} className="flex-1 bg-gray-200 rounded-lg py-2">Cancel</button>
          <button onClick={submit} disabled={saving} className="flex-1 bg-purple-600 text-white rounded-lg py-2 font-bold disabled:opacity-50">
            {saving ? "Proposing..." : "Propose Session"}
          </button>
        </div>
      </div>
    </div>
  )
}