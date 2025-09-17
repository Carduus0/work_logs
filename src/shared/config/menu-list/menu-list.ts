import { TMenuList } from './types'
import BuildingIcon from '@/shared/icons/building.svg'
import DashboardIcon from '@/shared/icons/dashboard.svg'
import DictionariesIcon from '@/shared/icons/dictionaries.svg'
import DefectsIcon from '@/shared/icons/defects.svg'
import DocumentIcon from '@/shared/icons/document.svg'

export const menuList: TMenuList = [
  {
    name: 'building',
    label: 'structure',
    icon: BuildingIcon,
    id: 'building'
  },
  {
    name: 'dashboards',
    label: 'dashboards',
    icon: DashboardIcon,
    id: 'dashboards'
  },
  {
    name: 'documentation',
    label: 'documentation',
    icon: DocumentIcon,
    id: 'documentation-label'
  },
  {
    name: 'dictionaries',
    label: 'settings',
    icon: DictionariesIcon,
    id: 'dictionaries'
  },
  {
    name: 'defects',
    label: 'defects',
    icon: DefectsIcon,
    id: 'defects'
  }
]
