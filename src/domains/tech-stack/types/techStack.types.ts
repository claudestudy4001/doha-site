export type TechCategory = 'core' | 'state' | 'routing' | 'i18n'

export interface TechItem {
  id: string
  label: string
  category: TechCategory
  color: string
  icon?: string
}
