'use client'

import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUp, Plus } from 'lucide-react'
import TeamPhoto from '@/src/components/TeamPhoto'
import { isTeamImage, type TeamMember } from '@/src/lib/team'

const inputClass = 'w-full rounded-lg border border-[#3B454C] bg-[#2B353C] px-3 py-2 text-white'
const controlClass = 'rounded-lg border border-[#3B454C] p-2 text-gray-200 hover:bg-[#2B353C] disabled:opacity-35'

export default function TeamPage() {
  const [members, setMembers] = useState<TeamMember[]>([])
  const [revision, setRevision] = useState<number | null>(null)
  const [newMemberIds, setNewMemberIds] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    async function loadTeam() {
      try {
        const response = await fetch('/api/team', { signal: controller.signal })
        const data = await response.json()
        if (!response.ok) throw new Error(data.error || 'Failed to load the team.')
        setMembers(data.members)
        setRevision(data.revision)
      } catch (err) {
        if (!controller.signal.aborted) setError(err instanceof Error ? err.message : 'Failed to load the team.')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }
    void loadTeam()
    return () => controller.abort()
  }, [])

  function updateMember(id: string, changes: Partial<TeamMember>) {
    setMembers((current) => current.map((member) => member.id === id ? { ...member, ...changes } : member))
    setNotice('')
  }

  function moveMember(index: number, offset: number) {
    setMembers((current) => {
      const reordered = [...current]
      const [member] = reordered.splice(index, 1)
      reordered.splice(index + offset, 0, member)
      return reordered
    })
    setNotice('')
  }

  function addMember() {
    const id = crypto.randomUUID()
    setMembers((current) => [...current, { id, name: '', position: '', image: '', visible: true }])
    setNewMemberIds((current) => [...current, id])
    setNotice('')
  }

  async function saveTeam(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaving(true)
    setError('')
    setNotice('')
    try {
      const response = await fetch('/api/team', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ members, revision }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Failed to save the team.')
      setMembers(data.members)
      setRevision(data.revision)
      setNewMemberIds([])
      setNotice('Team saved.')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save the team.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-white">Team</h1>
      <p className="mt-2 text-gray-400">Manage the members shown on the homepage.</p>
      {loading && <p role="status" className="mt-6 text-gray-300">Loading team…</p>}
      {error && <p role="alert" className="mt-4 text-red-400">{error}</p>}
      {notice && <p role="status" className="mt-4 text-green-400">{notice}</p>}

      {revision !== null && (
        <form onSubmit={saveTeam} className="mt-6">
          <fieldset disabled={saving} className="space-y-4 disabled:opacity-70">
            {members.map((member, index) => (
              <div key={member.id} className="flex flex-wrap items-start gap-4 rounded-xl border border-[#2B353C] bg-[#1a1f25] p-4">
                <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-lg bg-[#2B353C]">
                  {isTeamImage(member.image.trim()) && (
                    <TeamPhoto image={member.image.trim()} name={member.name} sizes="64px" className="object-cover" />
                  )}
                </div>
                <div className="grid min-w-48 flex-1 gap-3 sm:grid-cols-2">
                  <label className="space-y-1 text-sm text-gray-300">
                    <span>Name</span>
                    <input required className={inputClass} value={member.name} onChange={(event) => updateMember(member.id, { name: event.target.value })} />
                  </label>
                  <label className="space-y-1 text-sm text-gray-300">
                    <span>Position</span>
                    <input required className={inputClass} value={member.position} onChange={(event) => updateMember(member.id, { position: event.target.value })} />
                  </label>
                  <label className="space-y-1 text-sm text-gray-300 sm:col-span-2">
                    <span>Photo link</span>
                    <input required className={inputClass} value={member.image} placeholder="Google Drive or image URL" onChange={(event) => updateMember(member.id, { image: event.target.value })} />
                  </label>
                  <label className="flex items-center gap-2 text-sm text-gray-300">
                    <input type="checkbox" checked={member.visible} onChange={(event) => updateMember(member.id, { visible: event.target.checked })} />
                    Show on website
                  </label>
                </div>
                <div className="flex gap-2">
                  <button type="button" className={controlClass} onClick={() => moveMember(index, -1)} disabled={index === 0} aria-label={`Move ${member.name || 'member'} up`}>
                    <ArrowUp size={16} />
                  </button>
                  <button type="button" className={controlClass} onClick={() => moveMember(index, 1)} disabled={index === members.length - 1} aria-label={`Move ${member.name || 'member'} down`}>
                    <ArrowDown size={16} />
                  </button>
                  {newMemberIds.includes(member.id) && (
                    <button type="button" className={controlClass} onClick={() => setMembers((current) => current.filter(({ id }) => id !== member.id))}>Remove draft</button>
                  )}
                </div>
              </div>
            ))}
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={addMember} className="inline-flex items-center gap-2 rounded-lg bg-[#2B353C] px-4 py-2.5 text-sm text-white hover:bg-[#3B454C]">
                <Plus size={16} /> Add Member
              </button>
              <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700">
                {saving ? 'Saving…' : 'Save Team'}
              </button>
            </div>
          </fieldset>
        </form>
      )}
    </div>
  )
}
