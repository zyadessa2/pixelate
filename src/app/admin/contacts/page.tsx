import Link from 'next/link'
import { redirect } from 'next/navigation'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/src/lib/auth'
import prisma from '@/src/lib/prisma'

const pageSize = 25
const dateFormat = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Dubai',
})

export default async function ContactRequests({ searchParams }: {
  searchParams: Promise<{ page?: string }>
}) {
  if (!(await getServerSession(authOptions))) redirect('/admin/login')
  const requested = Number((await searchParams).page)
  const page = Number.isInteger(requested) && requested > 0 && requested < 1000000 ? requested : 1
  const requests = await prisma.contactRequest.findMany({
    orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
    skip: (page - 1) * pageSize,
    take: pageSize + 1,
  })

  return (
    <div className="text-white">
      <h1 className="text-3xl font-bold">Contact Requests</h1>
      <p className="mt-2 mb-8 text-gray-400">Newest first · Dubai time</p>
      <div className="overflow-x-auto rounded-xl border border-[#2B353C] bg-[#1a1f25]">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#2B353C] text-gray-200">
            <tr>{['Name', 'Phone', 'Email', 'Company name', 'Received'].map(label =>
              <th key={label} className="p-4 font-medium">{label}</th>
            )}</tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {requests.slice(0, pageSize).map(request => (
              <tr key={request.id} className="**:wrap-anywhere">
                <td className="p-4">{request.name}</td>
                <td className="p-4 whitespace-nowrap"><a className="hover:underline" href={`tel:${request.phone.replace(/[^+\d]/g, '')}`}>{request.phone}</a></td>
                <td className="p-4">{request.email ? <a className="hover:underline" href={`mailto:${request.email}`}>{request.email}</a> : '—'}</td>
                <td className="p-4">{request.companyName || '—'}</td>
                <td className="p-4 whitespace-nowrap text-gray-300">{dateFormat.format(request.createdAt)}</td>
              </tr>
            ))}
            {!requests.length && <tr><td colSpan={5} className="p-10 text-center text-gray-400">No requests on this page.</td></tr>}
          </tbody>
        </table>
      </div>
      <nav className="mt-6 flex gap-6 text-sm">
        {page > 1 && <Link href={`/admin/contacts?page=${page - 1}`}>← Newer</Link>}
        {requests.length > pageSize && <Link href={`/admin/contacts?page=${page + 1}`}>Older →</Link>}
      </nav>
    </div>
  )
}
