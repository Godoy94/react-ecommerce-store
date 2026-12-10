import { mockProducts } from '../data/mockProducts'
import { fetchProducts, normalizeProduct, USD_TO_BRL } from './productService'

const raw = {
  id: 7,
  title: ' Item ',
  price: 10,
  description: 'desc',
  category: 'jewelery',
  image: 'img.png',
  rating: { rate: 4.2, count: 33 },
}

function response(body: unknown, ok = true, status = 200) {
  return Promise.resolve({ ok, status, json: () => Promise.resolve(body) } as Response)
}

describe('productService', () => {
  it('normalizes API products converting USD to BRL', () => {
    expect(normalizeProduct(raw)).toMatchObject({
      id: 7,
      title: 'Item',
      price: 10 * USD_TO_BRL,
      rating: 4.2,
      ratingCount: 33,
    })
  })

  it('returns API products when the request succeeds', async () => {
    const result = await fetchProducts(() => response([raw]))
    expect(result.source).toBe('api')
    expect(result.products).toHaveLength(1)
  })

  it('falls back to mock data on network errors', async () => {
    const result = await fetchProducts(() => Promise.reject(new Error('offline')))
    expect(result).toEqual({ products: mockProducts, source: 'mock' })
  })

  it('falls back to mock data on HTTP errors and invalid payloads', async () => {
    expect((await fetchProducts(() => response({}, false, 500))).source).toBe('mock')
    expect((await fetchProducts(() => response({ nope: true }))).source).toBe('mock')
    expect((await fetchProducts(() => response([]))).source).toBe('mock')
  })
})
