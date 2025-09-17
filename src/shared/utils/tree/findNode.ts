import type { TreeViewOption, ETypeNode } from '@/feature/tree-view/model';
import type { TreeOption } from 'naive-ui';

export const findNode = (
  tree: readonly TreeViewOption[] | TreeViewOption[] | null | undefined,
  type: ETypeNode,
  id: number | string | undefined
): TreeViewOption | undefined => {
  if (!tree || !id) {
    return undefined;
  }
  for (const node of tree) {
    const nodeId =
      typeof node.id === 'number'
        ? node.id
        : typeof node.id === 'string'
          ? node.id
          : undefined;
    if (node.typeNode === type && nodeId === id) {
      return node;
    }
    if (node.children) {
      const children = node.children as TreeViewOption[];
      const found = findNode(children, type, id);
      if (found) {
        return found;
      }
    }
  }
  return undefined;
};
