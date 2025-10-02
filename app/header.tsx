import { TextEffect } from '@/components/ui/text-effect'
import Link from 'next/link'
import { BIO_DATA } from './data'

export function Header() {
  return (
    <header className="flex items-center justify-between">
      <div>
        <Link
          href="/"
          className="text-2xl font-medium text-black dark:text-white"
        >
          {BIO_DATA.name}
        </Link>
        <TextEffect
          as="p"
          preset="fade"
          per="char"
          className="text-lg text-zinc-600 dark:text-zinc-500"
          delay={0.5}
        >
          {BIO_DATA.role}
        </TextEffect>
      </div>
    </header>
  )
}
