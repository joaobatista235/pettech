import { FastifyReply, FastifyRequest } from 'fastify'

export async function validateJwt(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  try {
    const routeFreeList = ['POST-/user', 'POST-/user/signin']
    const validateRoute = `${request.method}-${request.routeOptions.url}`

    if (routeFreeList.includes(validateRoute)) return

    await request.jwtVerify()
  } catch (error) {
    console.error('JWT validation error:', error)
    return reply.status(401).send({ message: 'Unauthorized' })
  }
}
