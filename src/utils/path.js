export const getImagePath = (path) => {
  if (path.startsWith('/')) {
    return path
  }
  return `/${path}`
}