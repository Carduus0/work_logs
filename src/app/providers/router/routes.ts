import {
  metaAccount,
  metaPublic,
  metaTourPage,
  metaProjectPage,
  metaAccountDefault
} from './meta-config'
import { RouteRecordRaw } from 'vue-router'
import { AuthMeta } from '@/shared/composibles/useAuthGuard/types'
import { redirectIfAuthenticated } from './middleware'
import { keys } from '@/shared/config/i18n/keys'
import { paths } from '@/shared/constants'

const routes: Array<RouteRecordRaw & { meta?: AuthMeta }> = [
  {
    path: paths.ROOT,
    redirect: paths.PROJECTS
  },
  {
    path: paths.HOME,
    name: 'home',
    meta: { ...metaAccountDefault, title: keys.home.title },
    component: () => import('@/pages/page-home') // Страница приветствия
  },
  {
    path: paths.LOGIN,
    name: 'login',
    meta: metaPublic,
    beforeEnter: redirectIfAuthenticated,
    component: () => import('@/pages/login-page') // Страница входа в аккаунт
  },
  {
    path: paths.PROJECTS,
    name: 'projects',
    meta: { ...metaAccountDefault }, //, title: keys.projects.title
    component: () => import('@/pages/page-projects') // Страница проектов
  },
  {
    path: `${paths.PROJECTS}/:projectId`,
    name: 'project',
    component: () => import('@/pages/page-project'),
    meta: { ...metaProjectPage } //, title: keys.projects.title
  },
  {
    path: `${paths.PROJECTS}/:projectId/:${paths.BUILDING_ID}`,
    name: 'building',
    meta: { ...metaProjectPage }, //, title: "building"
    component: () => import('@/pages/page-building')
  },
  {
    path: `/projects/:projectId/:${paths.BUILDING_ID}/:${paths.SECTION_ID}`,
    name: 'section',
    meta: { ...metaProjectPage },
    component: () => import('@/pages/page-section')
  },
  {
    path: `/projects/:projectId/:${paths.BUILDING_ID}/:${paths.SECTION_ID}/:${paths.FLOOR_ID}`,
    name: 'floor',
    meta: { ...metaProjectPage },
    component: () => import('@/pages/page-floor')
  },
  {
    path: '/projects/:projectId/:buildingId/:sectionId/:floorId/:flatId',
    name: 'flat',
    meta: { ...metaProjectPage },
    component: () => import('@/pages/page-apartment')
  },
  {
    path: `${paths.PROJECTS}/:projectId/:${paths.BUILDING_ID}/:${paths.SECTION_ID}/:${paths.FLOOR_ID}/tour/:roomId?`,
    name: 'tour',
    meta: metaTourPage,
    component: () => import('@/pages/tour-new-by-tiles')
  },
  {
    path: `${paths.PROJECTS}/:projectId/:${paths.BUILDING_ID}/tour/:roomId?`,
    name: 'tour-building',
    meta: metaTourPage,
    component: () => import('@/pages/tour-building')
  },
  {
    path: '/projects/:projectId/documentation?doc_id=:docId',
    name: 'doc-view',
    meta: metaAccount,
    component: () => import('@/pages/temp-page-doc-view')
  },

  //     {
  //       path: `${paths.PROJECTS}/:${paths.PROJECT_ID}${paths.DOCUMENTATION}`,
  //       name: 'docs-table-view',
  //       meta: metaAccount,
  //       component: () => import('@/pages/temp-page-docs-table-view') // Страница приветствия
  //     },
  {
    path: paths.PROFILE,
    name: 'profile',
    meta: { ...metaAccountDefault, title: keys.account.title },
    component: () => import('@/pages/page-profile'),
    redirect: { name: 'profile-main' },
    children: [
      {
        path: '',
        name: 'profile-main',
        component: () => import('@/pages/page-profile/main')
      },
      {
        path: paths.MY_PROJECTS,
        name: 'profile-projects',
        component: () => import('@/pages/page-profile/projects')
      }
    ]
  },
  {
    path: `${paths.DASHBOARDS}/:projectId`,
    meta: { ...metaAccount, title: keys.settings },
    name: 'dashboards',
    component: () => import('@/pages/dashboards')
  },
  {
    path: `${paths.DICTIONARIES}/:projectId`,
    meta: { ...metaAccount, title: keys.settings },
    name: 'dictionaries',
    component: () => import('@/pages/dictionaries')
  },
  {
    path: `${paths.DEFECTS}/:projectId`,
    name: 'defects',
    meta: { ...metaAccount, title: keys.defects },
    component: () => import('@/pages/page-defects')
  },
  {
    path: `${paths.DEFECTS}/:projectId/:${paths.BUILDING_ID}/:${paths.SECTION_ID}/:${paths.FLOOR_ID}/:defectId`,
    name: 'defect',
    meta: { ...metaAccount, title: keys.defects },
    component: () => import('@/pages/page-defect')
  },
  {
    path: paths.NOT_FOUND,
    name: 'NotFound',
    meta: metaPublic,
    component: () => import('@/pages/not-found')
  },
  {
    path: paths.FORBIDDEN,
    name: 'Forbidden',
    meta: metaPublic,
    component: () => import('@/pages/page-forbidden')
  },
  {
    path: paths.SERVER_ERROR,
    name: 'ServerError',
    meta: metaPublic,
    component: () => import('@/pages/server-error')
  },
  {
    path: paths.UNAUTHORIZED,
    name: 'Unauthorized',
    meta: metaPublic,
    component: () => import('@/pages/page-unauthorized')
  },
  {
    path: paths.PAGE_NOTFOUND,
    name: 'PageNotFound',
    meta: metaPublic,
    component: () => import('@/pages/not-found')
  }
]

export default routes
