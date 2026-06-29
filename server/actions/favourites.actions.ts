'use server'

import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { auth } from '@/lib/auth'
import prisma from '@/lib/prisma'
import type { Favourite } from '@/lib/types'

async function getUserId(): Promise<string> {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user?.id) throw new Error('Not authenticated.')
  return session.user.id
}

export async function getFavourites(): Promise<Favourite[]> {
  try {
    const userId = await getUserId()
    const rows = await prisma.favourite.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    })
    return rows as Favourite[]
  } catch (error) {
    console.error('[getFavourites]:', error)
    throw new Error('Unable to load favourites. Please try again.')
  }
}

export async function addFavourite(ticker: string, companyName: string): Promise<void> {
  try {
    const userId = await getUserId()
    await prisma.favourite.upsert({
      where: { userId_ticker: { userId, ticker: ticker.toUpperCase() } },
      update: {},
      create: { userId, ticker: ticker.toUpperCase(), companyName },
    })
    revalidatePath('/dashboard')
    revalidatePath('/favourites')
    revalidatePath(`/stock/${ticker.toUpperCase()}`)
  } catch (error) {
    console.error('[addFavourite]:', error)
    throw new Error('Unable to add favourite. Please try again.')
  }
}

export async function removeFavourite(ticker: string): Promise<void> {
  try {
    const userId = await getUserId()
    await prisma.favourite.deleteMany({
      where: { userId, ticker: ticker.toUpperCase() },
    })
    revalidatePath('/dashboard')
    revalidatePath('/favourites')
    revalidatePath(`/stock/${ticker.toUpperCase()}`)
  } catch (error) {
    console.error('[removeFavourite]:', error)
    throw new Error('Unable to remove favourite. Please try again.')
  }
}