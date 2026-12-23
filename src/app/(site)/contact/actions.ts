'use server'

import prisma from '@/src/lib/prisma'

export async function submitContact(form: FormData) {
  const read = (key: string) => {
    const value = form.get(key)
    return typeof value === 'string' ? value.trim() : ''
  }
  const name = read('name')
  const phone = read('phone').replace(/[٠-٩۰-۹]/g, digit => String(digit.charCodeAt(0) & 15))
  const email = read('email')
  const companyName = read('companyName')

  if (!name || name.length > 100) return 'Please enter your name.'
  const digits = phone.replace(/\D/g, '')
  if (phone.length > 32 || !/^\+?[\d ().-]+$/.test(phone) || digits.length < 7 || digits.length > 15) {
    return 'Please enter a phone number with 7 to 15 digits.'
  }
  if (email && (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
    return 'Please check your email address.'
  }
  if (companyName.length > 150) return 'Please shorten your company name to 150 characters.'

  try {
    await prisma.contactRequest.create({
      data: { name, phone, email: email || null, companyName: companyName || null },
    })
    return null
  } catch {
    return 'We couldn’t save your details. Please try again or call us directly.'
  }
}
