export const metaAuthorized = {
  auth: {
    authorizedOnly: true
  }
}

export const metaUnauthorized = {
  auth: {
    unauthorizedOnly: true
  }
}
export const metaPublic = {
  layout: 'LayoutPublic',
  ...metaUnauthorized,
  title: 'public.title'
}
export const metaAccount = {
  layout: 'WithSidebarHeader',
  ...metaAuthorized,
  title: 'account.title'
}
export const metaAccountDefault = {
  layout: 'LayoutDefault',
  ...metaAuthorized,
  title: 'account.title'
}
export const metaProjectsPage = {
  layout: 'WithSidebarHeader',
  ...metaAuthorized,
  title: 'projects.title'
}
export const metaTourPage = {
  layout: 'WithSidebarHeader',
  ...metaAuthorized,
  title: 'project.title'
}
export const metaProjectPage = {
  layout: 'ProjectLayout',
  ...metaAuthorized,
  title: 'project.title'
}
