<template>
  <div class="breadcrumb" v-if="breadcrumbs && breadcrumbs.length > 0">
    <router-link
      v-for="(crumb, index) in breadcrumbs"
      :key="index"
      :to="crumb.link"
      class="breadcrumb-item"
      @click="crumb.onClick"
    >
      {{ crumb.text }}
      <span v-if="index < breadcrumbs.length - 1">/</span>
    </router-link>
  </div>
</template>

<script setup lang="ts">
import { RouteLocationNormalizedLoaded, useRoute, useRouter } from 'vue-router'
import { inject, computed, ref, watch, onMounted, nextTick } from 'vue'
import { keys } from '@/shared/config/i18n/keys'
import { useI18n } from 'vue-i18n'
import { paths } from '@/shared/constants'

import { useTreeViewModel } from '@/feature/tree-view/model'
import { TreeViewOption, ETypeNode } from '@/feature/tree-view/model'
import { findNode } from '@/shared/utils/tree/findNode'

const previousRoute = inject<RouteLocationNormalizedLoaded | null>('previousRoute', null)
const route = useRoute()
const router = useRouter()
const { t } = useI18n()
const treeViewModel = useTreeViewModel()
const projectId = ref(route.params.projectId as string)

const getParentNodes = (
  tree: TreeViewOption[] | null,
  node: TreeViewOption | undefined,
  parents: TreeViewOption[] = []
): TreeViewOption[] => {
  if (!tree || !node) {
    return parents
  }

  const findParent = (
    items: TreeViewOption[] | undefined,
    target: TreeViewOption
  ): boolean => {
    if (!items) {
      return false
    }
    for (const item of items) {
      if (
        item.children?.some(
          child => child.id === target.id && child.typeNode === target.typeNode
        )
      ) {
        if (!parents.some(p => p.id === item.id && p.typeNode === item.typeNode)) {
          parents.unshift(item)
        }
        findParent(tree, item)
        return true
      }
      if (item.children && findParent(item.children as TreeViewOption[], target)) {
        if (!parents.some(p => p.id === item.id && p.typeNode === item.typeNode)) {
          parents.unshift(item)
        }
        return true
      }
    }
    return false
  }

  findParent(tree, node)
  return parents
}

const calculateBreadcrumbs = (): { text: string; link: any; onClick?: () => void }[] => {
  const crumbs: { text: string; link: any; onClick?: () => void }[] = []
  const treeData = treeViewModel.treeData
  const selectedNode = treeViewModel.selectedNode
  const projectIdFromRoute = route.params.projectId as string | undefined

  const getProjectCrumb = () => {
    if (projectIdFromRoute && treeData) {
      const projectNode = findNode(
        treeData,
        ETypeNode.PROJECT,
        Number(projectIdFromRoute)
      )
      const projectName = projectNode
        ? projectNode.label || 'Unknown Project'
        : 'Unknown Project'
      return {
        text: `${t(keys.project.title)}: ${projectName}`,
        link: { name: 'project', params: { projectId: projectIdFromRoute } }
      }
    }
    return null
  }

  if (route.name === 'profile') {
    crumbs.push({ text: t(keys.account.title), link: { name: 'profile' } })
  } else if (route.name === 'projects') {
    crumbs.push({ text: t(keys.projects.title), link: { name: 'projects' } })
  } else if (route.name === 'dictionaries' && projectIdFromRoute) {
    const projectCrumb = getProjectCrumb()
    if (projectCrumb) {
      crumbs.push(projectCrumb)
    }
    crumbs.push({
      text: t(keys.settings),
      link: { name: 'dictionaries', params: { projectId: projectIdFromRoute } }
    })
  } else if (route.name === 'dashboards' && projectIdFromRoute) {
    // const projectCrumb = getProjectCrumb()
    // if (projectCrumb) {
    //   crumbs.push(projectCrumb)
    // }
    crumbs.push({
      text: t(keys.dashboards),
      link: { name: 'dashboards' } //, params: { projectId: projectIdFromRoute }// временно убрать, т.к. один дашборд для всех проектов
    })
  } else if (route.name === 'documentation' && projectIdFromRoute) {
    const projectCrumb = getProjectCrumb()
    if (projectCrumb) {
      crumbs.push(projectCrumb)
    }
    crumbs.push({
      text: t(keys.documentation),
      link: { name: 'documentation', params: { projectId: projectIdFromRoute } }
    })
  } else if (route.name === 'defects' && projectIdFromRoute) {
    const projectCrumb = getProjectCrumb()
    if (projectCrumb) {
      crumbs.push(projectCrumb)
    }
    crumbs.push({
      text: t(keys.defects),
      link: { name: 'defects', params: { projectId: projectIdFromRoute } }
    })
  } else if (route.name === 'defect' && projectIdFromRoute) {
    const projectCrumb = getProjectCrumb()
    if (projectCrumb) {
      crumbs.push(projectCrumb)
    }
    crumbs.push({
      text: t(keys.defectCard),
      link: { name: 'defect', params: { projectId: projectIdFromRoute } }
    })

    // Здесь можно добавить building, section, floor если необходимо отображать их в крошках
  } else if (projectIdFromRoute && selectedNode && treeData) {
    const currentNode = findNode(
      treeData,
      selectedNode.typeNode,
      selectedNode[selectedNode.typeNode + 'Id']
    )
    const parentNodes = getParentNodes(treeData, currentNode)
    const path = [...parentNodes, currentNode].filter(Boolean) as TreeViewOption[]

    path.forEach(node => {
      const linkParams: Record<string, string | number | undefined> = {
        projectId: projectId.value,
        buildingId: parentNodes.find(p => p.typeNode === ETypeNode.BUILDING)?.id,
        sectionId: parentNodes.find(p => p.typeNode === ETypeNode.SECTIONS)?.id,
        floorId: parentNodes.find(p => p.typeNode === ETypeNode.FLOORS)?.id,
        flatId: parentNodes.find(p => p.typeNode === ETypeNode.FLATS)?.id
      }
      let name: string | undefined
      let clickHandler: (() => void) | undefined

      switch (node.typeNode) {
        case ETypeNode.PROJECT:
          name = 'project'
          linkParams.projectId = node.id as number
          delete linkParams.buildingId
          delete linkParams.sectionId
          delete linkParams.floorId
          delete linkParams.flatId
          clickHandler = () => {
            treeViewModel.setSelectedNode({
              typeNode: ETypeNode.PROJECT,
              projectId: node.id as number,
              name: node.label || ''
            })
          }
          break
        case ETypeNode.BUILDING:
          name = 'building'
          linkParams.buildingId = Number(node.id)
          delete linkParams.sectionId
          delete linkParams.floorId
          delete linkParams.flatId
          clickHandler = () => {
            treeViewModel.setSelectedNode({
              typeNode: ETypeNode.BUILDING,
              projectId: Number(projectId.value),
              buildingId: node.id as number,
              name: node.label || ''
            })
          }
          break
        case ETypeNode.SECTIONS:
          name = 'section'
          linkParams.sectionId = Number(node.id)
          delete linkParams.floorId
          delete linkParams.flatId
          clickHandler = () => {
            treeViewModel.setSelectedNode({
              typeNode: ETypeNode.SECTIONS,
              projectId: Number(projectId.value),
              buildingId: parentNodes.find(p => p.typeNode === ETypeNode.BUILDING)
                ?.id as number,
              sectionId: node.id as number,
              name: node.label || ''
            })
          }
          break
        case ETypeNode.FLOORS:
          name = 'floor'
          linkParams.floorId = Number(node.id)
          delete linkParams.flatId
          clickHandler = () => {
            treeViewModel.setSelectedNode({
              typeNode: ETypeNode.FLOORS,
              projectId: Number(projectId.value),
              buildingId: parentNodes.find(p => p.typeNode === ETypeNode.BUILDING)
                ?.id as number,
              sectionId: parentNodes.find(p => p.typeNode === ETypeNode.SECTIONS)
                ?.id as number,
              floorId: node.id as number,
              name: node.label || ''
            })
          }
          break
        case ETypeNode.FLATS:
          name = 'flat'
          linkParams.flatId = Number(node.id)
          clickHandler = () => {
            treeViewModel.setSelectedNode({
              typeNode: ETypeNode.FLATS,
              projectId: Number(projectId.value),
              buildingId: parentNodes.find(p => p.typeNode === ETypeNode.BUILDING)
                ?.id as number,
              sectionId: parentNodes.find(p => p.typeNode === ETypeNode.SECTIONS)
                ?.id as number,
              floorId: parentNodes.find(p => p.typeNode === ETypeNode.FLOORS)
                ?.id as number,
              flatId: node.id as number,
              name: node.label || ''
            })
          }
          break
      }

      crumbs.push({
        text: node.label || 'Unknown',
        link: name ? { name, params: linkParams } : {},
        onClick: clickHandler
      })
    })
  }

  return crumbs
}

const breadcrumbs = computed(() => calculateBreadcrumbs())
</script>
<style scoped lang="scss">
.breadcrumb {
  display: flex;
  align-items: center;
}

.breadcrumb-item {
  color: var(--Color-Text-text-color-primary, #303133);
  text-align: center;
  font-family: Inter;
  font-size: 18px;
  font-style: normal;
  font-weight: 500;
  line-height: 26px;
  text-decoration: none;
  margin-right: 5px;

  &:last-child {
    margin-right: 0;
  }

  &:hover {
    text-decoration: underline;
  }
}
</style>
