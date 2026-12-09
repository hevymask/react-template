import { projectConfig } from '@/lib/utils'

// Need to be called for each page component.
export function useSetup({ title }: { title: string }) {
  document.title = `${title} | ${projectConfig.siteName}`
}
