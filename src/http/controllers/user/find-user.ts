import { Person } from '@/entities/person.entity'
import { User } from '@/entities/user.entity'
import { makeFindWithPersonUseCase } from '@/use-cases/factory/make-find-with-person'
import { FastifyReply, FastifyRequest } from 'fastify'
import { z } from 'zod'

export async function findUser(
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<(User & Person) | undefined> {
  const registerParamsSchema = z.object({
    id: z.coerce.number(),
  })

  const { id } = registerParamsSchema.parse(request.params)

  try {
    const findWithPersonUseCase = makeFindWithPersonUseCase()

    const user = await findWithPersonUseCase.handler(id)

    return reply.status(200).send(user)
  } catch (error) {
    console.error(`Error finding user: ${error}`)
    throw error
  }
}
