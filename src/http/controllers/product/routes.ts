import { FastifyInstance } from 'fastify'
import { create } from './create'
import { deleteProduct } from './delete'
import { findAllProducts } from './find-all-products'
import { findProduct } from './find-product'
import { updateProduct } from './update'

export async function productRoutes(app: FastifyInstance) {
  app.post('/products', create)
  app.get('/products', findAllProducts)
  app.get('/products/:id', findProduct)
  app.put('/products/:id', updateProduct)
  app.delete('/products/:id', deleteProduct)
}
