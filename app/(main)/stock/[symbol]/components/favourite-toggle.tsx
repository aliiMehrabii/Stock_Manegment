'use client'

import { useState, useTransition } from 'react'
import { StarIcon, LoaderCircleIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { addFavourite, removeFavourite } from '@/server/actions/favourites.actions'

interface FavouriteToggleProps {
  symbol: string
  companyName: string
  isFavourited: boolean
}

export function FavouriteToggle({ symbol, companyName, isFavourited }: FavouriteToggleProps) {
  const [favourited, setFavourited] = useState(isFavourited)
  const [isPending, startTransition] = useTransition()

  function toggle() {
    startTransition(async () => {
      if (favourited) {
        await removeFavourite(symbol)
        setFavourited(false)
      } else {
        await addFavourite(symbol, companyName)
        setFavourited(true)
      }
    })
  }

  return (
    <Button
      variant={favourited ? 'secondary' : 'outline'}
      onClick={toggle}
      disabled={isPending}
      className="cursor-pointer gap-2"
    >
      {isPending ? (
        <LoaderCircleIcon className="size-4 animate-spin" />
      ) : (
        <StarIcon
          className={`size-4 ${favourited ? 'fill-amber-400 text-amber-400' : 'text-zinc-400'}`}
        />
      )}
      {favourited ? 'در علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
    </Button>
  )
}
