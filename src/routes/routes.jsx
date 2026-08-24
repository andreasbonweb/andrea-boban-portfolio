export const categories = [
  { key: 'singing', path: '/singing' },
  { key: 'writing', path: '/writing' },
  { key: 'design', path: '/design' },
  { key: 'others', path: '/others' },
]

export function categoryKeyFromPathname(pathname) {
  const clean = pathname.replace(/\/+$/, '')
  const match = categories.find(c => c.path === clean)
  return match?.key ?? null
}
