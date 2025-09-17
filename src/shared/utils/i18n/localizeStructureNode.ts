import i18n from '@/shared/config/i18n';
import { IStructureNode } from '@/types/project'

const { t } = i18n.global;

export function localizeStructureNode(node: IStructureNode): IStructureNode {
  const prefixKeyMap: Record<string, string> = {
    project: 'projectPage.projectPrefix',
    building: 'buildingPage.buildingPrefix',
    section: 'sectionPage.sectionPrefix',
    floor: 'floorPage.floorPrefix',
    apartment: 'pageApartment.apartmentPrefix'
  };

  const prefixKey = prefixKeyMap[node.nodeType] || '';
  const localizedName = prefixKey ? `${t(prefixKey)} ${node.displayName}` : node.displayName;

  return {
    ...node,
    displayName: localizedName // Локализуем `displayName`
  };
}
