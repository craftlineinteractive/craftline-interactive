import docView from './products/apps/doc-view'
import postmark from './products/apps/postmark'
import diceDoku from './products/games/dicedoku'
import wordSearch from './products/games/word-search'

export const apps = [docView, postmark]
export const games = [wordSearch, diceDoku]
export const products = [...apps, ...games]

export function getProductPath(product, page = '') {
  const collection = product.kind === 'Game' ? 'game' : 'app'
  return `/${collection}/${product.slug}/${page ? `${page}/` : ''}`
}
