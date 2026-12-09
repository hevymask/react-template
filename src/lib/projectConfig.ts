import z from 'zod'

const projectConfigSchema = z.object({
  siteName: z.string()
})

type ProjectConfig = z.infer<typeof projectConfigSchema>

export function setProjectConfig(config: ProjectConfig) {
  return projectConfigSchema.parse(config)
}
