export interface TeamMember {
  id: string
  name: string
  position: string
  image: string
  visible: boolean
}

export const initialTeam: TeamMember[] = [
  { id: 'team-1', image: '/team/team-1.png', name: 'ESLAM MAHROUS', position: 'CEO', visible: true },
  { id: 'team-2', image: '/team/team-2.png', name: 'RAMY WADIE', position: 'Account Director', visible: true },
  { id: 'team-3', image: '/team/team-3.png', name: 'MOHAMED ASHRAF', position: 'Operations & Logistics coordinator', visible: true },
  { id: 'team-4', image: '/team/team-4.png', name: 'VIKRAM SETHI', position: 'Creative Director', visible: true },
  { id: 'team-5', image: '/team/team-5.png', name: 'ELIAS SARKIS', position: 'Production Manager', visible: true },
  { id: 'team-6', image: '/team/team-6.png', name: 'YASMINA FARHAT', position: 'Event Project Manager', visible: true },
  { id: 'team-7', image: '/team/team-7.jpg', name: 'KARIM WAEL', position: 'Senior Graphic & Web Designer', visible: true },
]

export function isTeamImage(value: string) {
  if (/^\/(?!\/)[\w./-]+\.(?:avif|gif|jpe?g|png|webp)$/i.test(value)) return true

  try {
    const url = new URL(value)
    return url.protocol === 'https:' && !url.username && !url.password
  } catch {
    return false
  }
}
