import type { TechItem } from '@/domains/tech-stack/types/techStack.types'

export const TECH_STACK_DATA: TechItem[] = [
  {
    id: 'html',
    label: 'HTML',
    category: 'core',
    color: '#E34C26',
    icon: '📄',
  },
  {
    id: 'react',
    label: 'React',
    category: 'core',
    color: '#61DAFB',
    icon: '⚛️',
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    category: 'core',
    color: '#3178C6',
    icon: '🔷',
  },
  {
    id: 'tailwind',
    label: 'Tailwind CSS',
    category: 'core',
    color: '#38BDF8',
    icon: '🎨',
  },
  {
    id: 'react-query',
    label: 'React Query',
    category: 'state',
    color: '#FF4154',
    icon: '📡',
  },
  {
    id: 'zustand',
    label: 'Zustand',
    category: 'state',
    color: '#8B5CF6',
    icon: '🐻',
  },
  {
    id: 'react-router',
    label: 'React Router',
    category: 'routing',
    color: '#CA4245',
    icon: '🛣️',
  },
  {
    id: 'i18next',
    label: 'react-i18next',
    category: 'i18n',
    color: '#26A69A',
    icon: '🌍',
  },
]
