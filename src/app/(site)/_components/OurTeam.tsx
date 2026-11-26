import Header from '@/src/components/Header'
import TeamPhoto from '@/src/components/TeamPhoto'
import { getTeam } from '@/src/lib/team-data'

const OurTeam = async () => {
  const { members } = await getTeam()
  const team = members.filter((member) => member.visible)
  const [firstMember] = team
  if (!firstMember) return null

  return (
    <section id="team" className="bg-[#0F1419] relative min-h-screen px-4 py-16 sm:px-6 md:py-20 lg:px-8 lg:py-24 overflow-hidden">
      <div 
        className="absolute left-0 top-0 h-full w-1/3 opacity-30 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '30px 30px'
        }}
      />
      
      <div 
        className="absolute right-0 top-0 h-full w-1/3 opacity-30 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '30px 30px'
        }}
      />

      <div className="relative mx-auto max-w-7xl rounded-[20px] bg-[#2B353C]/10 p-6 backdrop-blur-sm sm:rounded-[25px] sm:p-8 md:rounded-[30px] md:p-10 lg:rounded-[35px] lg:p-12 xl:p-16 z-10">
        <Header 
          word1="Our" 
          word2="Team" 
          para="Meet the talented individuals behind Pixelate's success" 
        />

        <div className="mb-6 sm:hidden">
          <div className="group relative flex flex-col items-center text-center">
            <div className="relative w-full aspect-[3/4] overflow-hidden rounded-[10px] mb-4">
              <TeamPhoto
                image={firstMember.image}
                name={firstMember.name}
                sizes="100vw"
                className="object-cover grayscale transition-all duration-300 group-hover:grayscale-0"
              />
            </div>

            <div className="space-y-1">
              <h3 className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-white uppercase tracking-wide">
                {firstMember.name}
              </h3>

              <p className="font-[family-name:var(--font-poppins)] text-xs text-gray-400">
                {firstMember.position}
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-7">
          {team.map((member, index) => (
            <div
              key={member.id}
              className={`group relative flex flex-col items-center text-center ${index === 0 ? 'hidden sm:flex' : ''}`}
            >
              <div className="relative w-full aspect-[3/4] overflow-hidden rounded-[10px] mb-4">
                <TeamPhoto
                  image={member.image}
                  name={member.name}
                  sizes="(min-width: 1280px) 14vw, (min-width: 768px) 33vw, 50vw"
                  className="object-cover grayscale transition-all duration-300 group-hover:grayscale-0"
                />
              </div>

              <div className="space-y-1">
                <h3 className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-white uppercase tracking-wide">
                  {member.name}
                </h3>

                <p className="font-[family-name:var(--font-poppins)] text-xs text-gray-400">
                  {member.position}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default OurTeam
