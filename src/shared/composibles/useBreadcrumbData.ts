import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useTreeViewModel, ETypeNode, TreeViewOption } from '@/feature/tree-view/model'
import { useProjectsModel } from '@/entities/projects/model'
import { useBuildingModel } from '@/entities/buildings/model'
import { useSectionsModel } from '@/entities/sections/model'
import { useFloorsModel } from '@/entities/floors/model'
import { useFlatsModel } from '@/entities/flats/model'
import { findNode } from '@/shared/utils/tree/findNode'
import { useI18n } from 'vue-i18n'

export function useBreadcrumbData() {
  const treeViewModel = useTreeViewModel()
  const route = useRoute()
  const { locale } = useI18n()
  const isLoading = ref(true)
  const projectsModel = useProjectsModel()
  const buildingModel = useBuildingModel()
  const sectionsModel = useSectionsModel()
  const floorsModel = useFloorsModel()
  const flatsModel = useFlatsModel()

  async function loadTreeData() {
    isLoading.value = true

    const projectIdFromRoute = route.params.projectId as string | undefined
    const buildingIdFromRoute = route.params.buildingId as string | undefined
    const sectionIdFromRoute = route.params.sectionId as string | undefined
    const floorIdFromRoute = route.params.floorId as string | undefined
    const flatIdFromRoute = route.params.flatId as string | undefined

    try {
      // Загрузка данных проекта (если необходимо)
      if (
        projectIdFromRoute &&
        !projectsModel.projectsList.initialized &&
        projectsModel.fetchProjects
      ) {
        await projectsModel.fetchProjects()
      }

      if (projectIdFromRoute && projectsModel.projectsList.data) {
        const projectData = projectsModel.projectsList.data.find(
          project => project.projectId === Number(projectIdFromRoute)
        )

        let initialSelectedNode: any = null

        if (projectData) {
          initialSelectedNode = {
            typeNode: ETypeNode.PROJECT,
            projectId: Number(projectIdFromRoute),
            name: projectData.name || projectData.nameEn || ''
          }

          if (flatIdFromRoute) {
            initialSelectedNode = {
              typeNode: ETypeNode.FLATS,
              projectId: Number(projectIdFromRoute),
              buildingId: Number(buildingIdFromRoute!),
              sectionId: Number(sectionIdFromRoute!),
              floorId: Number(floorIdFromRoute!),
              flatId: Number(flatIdFromRoute!),
              name:
                findNode(treeViewModel.treeData, ETypeNode.FLATS, Number(flatIdFromRoute))
                  ?.label || ''
            }
          } else if (floorIdFromRoute) {
            initialSelectedNode = {
              typeNode: ETypeNode.FLOORS,
              projectId: Number(projectIdFromRoute),
              buildingId: Number(buildingIdFromRoute!),
              sectionId: Number(sectionIdFromRoute!),
              floorId: Number(floorIdFromRoute!),
              name:
                findNode(
                  treeViewModel.treeData,
                  ETypeNode.FLOORS,
                  Number(floorIdFromRoute)
                )?.label || ''
            }
          } else if (sectionIdFromRoute) {
            initialSelectedNode = {
              typeNode: ETypeNode.SECTIONS,
              projectId: Number(projectIdFromRoute),
              buildingId: Number(buildingIdFromRoute!),
              sectionId: Number(sectionIdFromRoute!),
              name:
                findNode(
                  treeViewModel.treeData,
                  ETypeNode.SECTIONS,
                  Number(sectionIdFromRoute)
                )?.label || ''
            }
          } else if (buildingIdFromRoute) {
            initialSelectedNode = {
              typeNode: ETypeNode.BUILDING,
              projectId: Number(projectIdFromRoute),
              buildingId: Number(buildingIdFromRoute!),
              name:
                findNode(
                  treeViewModel.treeData,
                  ETypeNode.BUILDING,
                  Number(buildingIdFromRoute)
                )?.label || ''
            }
          }
        }

        treeViewModel.setSelectedNode(initialSelectedNode)

        // Загрузка данных дерева (адаптировано из TreeView)
        const expanded_keys = {
          0: { data: Number(projectIdFromRoute), f: buildingModel.fetchBuildingList }, // Используем buildingModel
          1: {
            data: buildingIdFromRoute ? Number(buildingIdFromRoute) : undefined,
            key: buildingIdFromRoute
              ? `${ETypeNode.BUILDING}_${buildingIdFromRoute}`
              : undefined,
            f: sectionsModel.fetchSections // Используем sectionsModel
          },
          2: {
            data: sectionIdFromRoute ? Number(sectionIdFromRoute) : undefined,
            key: sectionIdFromRoute
              ? `${ETypeNode.SECTIONS}_${sectionIdFromRoute}`
              : undefined,
            f: floorsModel.fetchFloors // Используем floorsModel
          },
          3: {
            data: floorIdFromRoute ? Number(floorIdFromRoute) : undefined,
            key: floorIdFromRoute ? `${ETypeNode.FLOORS}_${floorIdFromRoute}` : undefined,
            f: flatsModel.fetchFlats // Используем flatsModel
          }
        }

        const keysToExpandAsNumbers: number[] = Object.values(expanded_keys)
          .filter(item => 'key' in item && item.key)
          .map(item => {
            const keyPart = (item as { key: string | undefined }).key!.split('_')[1]
            return keyPart ? Number(keyPart) : undefined
          })
          .filter(item => typeof item === 'number') as number[]

        treeViewModel.setExpandedKeys(keysToExpandAsNumbers)

        const dataToFetch = Object.values(expanded_keys)
          .filter(item => item.f instanceof Function && item.data !== undefined)
          .map(item => item.f!((item as { data: number | undefined }).data!))

        await Promise.allSettled(dataToFetch)

        // После загрузки данных, вызываем bind-функции для обновления treeData
        bindProject(projectData)
        bindBuilding(buildingModel.buildingList.data)
        bindSection(sectionsModel.sectionsList.data)
        bindFloor(floorsModel.floorsList.data)
        bindFlat(flatsModel.flatsList.data)
      }
    } catch (error) {
      console.error('Ошибка при загрузке данных для хлебных крошек:', error)
    } finally {
      isLoading.value = false
    }
  }

  // Функции bind... (перенесены из TreeView.vue)
  const bindProject = (project: any) => {
    if (
      project &&
      typeof project === 'object' &&
      project.projectId &&
      (project.name || project.nameEn)
    ) {
      const projectNode = {
        key: `${ETypeNode.PROJECT}_${project.projectId}`,
        id: project.projectId,
        get label() {
          return locale.value
            ? project.name || project.nameEn
            : project.nameEn || project.name
        },
        typeNode: ETypeNode.PROJECT,
        children: []
      }

      // **Заменяем, а не добавляем**
      treeViewModel.setTreeData([projectNode])
    } else {
      treeViewModel.setTreeData([]) // Очищаем, если project пустой
    }
  }

  const bindBuilding = (building: any) => {
    if (building && Array.isArray(building)) {
      const newBuildingData =
        building?.map(item => ({
          key: `${ETypeNode.BUILDING}_${item.buildingId || ETypeNode.BUILDING}`,
          id: item.buildingId || ETypeNode.BUILDING,
          get label() {
            return locale.value ? item.name || item.nameEn : item.nameEn || item.name
          },
          typeNode: ETypeNode.BUILDING,
          children: []
        })) || []
      // Заменяем все дочерние элементы проекта на новые здания
      const currentTreeData = [...treeViewModel.treeData]
      const projectNodeIndex = currentTreeData.findIndex(
        node => node.typeNode === ETypeNode.PROJECT
      )
      if (projectNodeIndex > -1) {
        currentTreeData[projectNodeIndex] = {
          ...currentTreeData[projectNodeIndex],
          children: newBuildingData
        }
        treeViewModel.setTreeData(currentTreeData)
      }
    } else {
      const currentTreeData = [...treeViewModel.treeData]
      const projectNodeIndex = currentTreeData.findIndex(
        node => node.typeNode === ETypeNode.PROJECT
      )
      if (projectNodeIndex > -1) {
        currentTreeData[projectNodeIndex] = {
          ...currentTreeData[projectNodeIndex],
          children: []
        }
        treeViewModel.setTreeData(currentTreeData)
      }
    }
  }

  const bindSection = (section: any) => {
    if (section) {
      const currentTreeData = [...treeViewModel.treeData]
      section.forEach(({ buildingId, sectionId, name, nameEn }) => {
        const projectNode = currentTreeData.find(
          node => node.typeNode === ETypeNode.PROJECT
        )
        let buildingNode: TreeViewOption | undefined = undefined

        if (projectNode && projectNode.children) {
          // Явно приводим тип projectNode.children к TreeViewOption[]
          buildingNode = (projectNode.children as TreeViewOption[]).find(
            (b: TreeViewOption) => b.id === buildingId
          )
        }

        if (buildingNode) {
          const newSection = {
            key: `${ETypeNode.SECTIONS}_${sectionId}`,
            id: sectionId,
            get label() {
              return locale.value ? name || nameEn : nameEn || name
            },
            typeNode: ETypeNode.SECTIONS,
            children: []
          }
          buildingNode.children = [
            ...(buildingNode.children || []).filter(
              child => child.key !== newSection.key
            ),
            newSection
          ]
        }
      })
      treeViewModel.setTreeData(currentTreeData)
    }
  }

  const bindFloor = (floor: any) => {
    if (!floor || floor.length === 0) return

    const currentTreeData = [...treeViewModel.treeData]
    floor.forEach(({ sectionId, name, nameEn, buildingId, floorId }) => {
      const projectNode = currentTreeData.find(
        node => node.typeNode === ETypeNode.PROJECT
      )
      let buildingNode: TreeViewOption | undefined = undefined
      if (projectNode && projectNode.children) {
        buildingNode = (projectNode.children as TreeViewOption[]).find(
          (b: TreeViewOption) => b.id === buildingId
        )
      }
      let sectionNode: TreeViewOption | undefined = undefined
      if (buildingNode && buildingNode.children) {
        sectionNode = (buildingNode.children as TreeViewOption[]).find(
          (s: TreeViewOption) => s.id === sectionId
        )
      }

      if (sectionNode) {
        const newFloor = {
          key: `${ETypeNode.FLOORS}_${floorId}`,
          id: floorId,
          get label() {
            return locale.value ? name || nameEn : nameEn || name
          },
          typeNode: ETypeNode.FLOORS,
          children: []
        }
        sectionNode.children = [
          ...(sectionNode.children || []).filter(child => child.key !== newFloor.key),
          newFloor
        ]
      }
    })
    treeViewModel.setTreeData(currentTreeData)
  }

  const bindFlat = (flat: any) => {
    if (!flat || flat.length === 0) return

    const currentTreeData = [...treeViewModel.treeData]
    flat.forEach(({ floorId, name, nameEn, flatId, buildingId, sectionId }) => {
      const projectNode = currentTreeData.find(
        node => node.typeNode === ETypeNode.PROJECT
      )
      let buildingNode: TreeViewOption | undefined = undefined
      if (projectNode && projectNode.children) {
        buildingNode = (projectNode.children as TreeViewOption[]).find(
          (b: TreeViewOption) => b.id === buildingId
        )
      }
      let sectionNode: TreeViewOption | undefined = undefined
      if (buildingNode && buildingNode.children) {
        sectionNode = (buildingNode.children as TreeViewOption[]).find(
          (s: TreeViewOption) => s.id === sectionId
        )
      }
      let floorNode: TreeViewOption | undefined = undefined
      if (sectionNode && sectionNode.children) {
        floorNode = (sectionNode.children as TreeViewOption[]).find(
          (f: TreeViewOption) => f.id === floorId
        )
      }

      if (floorNode) {
        const newFlat = {
          key: `${ETypeNode.FLATS}_${flatId}`,
          id: flatId,
          get label() {
            return locale.value ? name || nameEn : nameEn || name
          },
          typeNode: ETypeNode.FLATS,
          children: []
        }
        floorNode.children = [
          ...(floorNode.children || []).filter(child => child.key !== newFlat.key),
          newFlat
        ]
      }
    })
    treeViewModel.setTreeData(currentTreeData)
  }

  return { isLoading, loadTreeData, treeViewModel }
}
