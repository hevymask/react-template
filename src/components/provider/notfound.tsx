import { useSetup } from '@/hooks/setup.ts'
import { m } from '@/paraglide/messages.js'

export function NotfoundProvider() {
  useSetup({ title: m['routes.notfound.title']() })

  return (
    <div>{m['routes.notfound.title']()}</div>
  )
}
