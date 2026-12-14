import { useEffect, useState } from 'react'
import "./SessionsList.css";

export default function SessionsList({ isMentor }) {
  const [sessions, setSessions] = useState([])
  const [suggesting, setSuggesting] = useState(null)
  const [suggestedDate, setSuggestedDate] = useState('')
  const [suggestedTime, setSuggestedTime] = useState('')
  const [loading, setLoading] = useState(true)

  const fetchSessions = async () => {
    try {
      const token = localStorage.getItem('access')
      const res = await fetch('/api/mentor/sessions/my/', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      const data = await res.json()
      // If backend returns error object, don't crash
      if (Array.isArray(data)) {
        setSessions(data)
      } else {
        setSessions([])
        console.log("Sessions error:", data)
      }
    } catch (err) {
      console.log("Could not load sessions", err)
      setSessions([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchSessions() }, [])

  const respond = async (id, action) => {
    const token = localStorage.getItem('access')
    await fetch(`/api/mentor/sessions/${id}/respond/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ action, suggested_date: suggestedDate, suggested_time: suggestedTime })
    })
    fetchSessions()
  }

  const complete = async (id) => {
    const notes = prompt("Add a quick note about this session (optional):")
    const token = localStorage.getItem('access')
    await fetch(`/api/mentor/sessions/${id}/complete/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ notes })
    })
    fetchSessions()
  }

  if (loading) return <p className="text-gray-500">Loading sessions...</p>
  if (sessions.length === 0) return <p className="text-gray-500">No sessions yet. Accept a mentorship to plan one!</p>

  return (
    <div className="space-y-3">
      {sessions.map(s => (
        <div key={s.id} className="border rounded-xl p-4 bg-white shadow-sm">
          <div className="flex justify-between">
            <h3 className="font-bold">{s.title}</h3>
            <span className={`px-2 py-1 rounded-full text-xs ${s.status === 'confirmed' ? 'bg-green-100 text-green-700' : s.status === 'proposed' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100'}`}>{s.status.toUpperCase()}</span>
          </div>
          <p className="text-sm text-gray-600 mt-1">📅 {s.date} at {s.time} • {s.duration_minutes} mins</p>
          <p className="text-sm mt-1">📝 {s.agenda || 'No agenda yet'}</p>
          {/* Show who it's with */}
          <p className="text-xs text-gray-500 mt-1">
            {isMentor ? `With: ${s.mentee_name}` : `With Mentor: ${s.mentor_name}`}
          </p>

          <div className="flex gap-2 mt-3 flex-wrap">
            {s.status === 'confirmed' && <a href={s.meeting_link} target="_blank" rel="noreferrer" className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-bold">🔗 Join Session</a>}
            {s.status === 'confirmed' && <a href={s.google_calendar_url} target="_blank" rel="noreferrer" className="bg-white border px-4 py-2 rounded-lg text-sm">📅 Add to Google Calendar</a>}
            {s.status === 'confirmed' && <button onClick={() => complete(s.id)} className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm">✓ Mark Completed</button>}

            {!isMentor && s.status === 'proposed' && (
              <>
                <button onClick={() => respond(s.id, 'confirm')} className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-bold">✓ Accept Session</button>
                <button onClick={() => setSuggesting(s.id)} className="bg-yellow-500 text-white px-4 py-2 rounded-lg text-sm">Suggest Another Time</button>
              </>
            )}
          </div>

          {suggesting === s.id && (
            <div className="mt-3 bg-yellow-50 p-3 rounded-lg flex gap-2">
              <input type="date" className="border rounded p-1" onChange={e => setSuggestedDate(e.target.value)} />
              <input type="time" className="border rounded p-1" onChange={e => setSuggestedTime(e.target.value)} />
              <button onClick={() => { respond(s.id, 'suggest'); setSuggesting(null) }} className="bg-black text-white px-3 rounded">Send</button>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}