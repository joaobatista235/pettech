import { makeSigninUseCase } from '@/use-cases/factory/make-signin-use-case'
import { FastifyReply, FastifyRequest } from 'fastify'
import { compare } from 'bcryptjs'
import { z } from 'zod'
import { InvalidCredentialsError } from '@/use-cases/errors/invalid-credentials-error'

export async function signin(request: FastifyRequest, reply: FastifyReply) {
  const registerBodySchema = z.object({
    username: z.string().min(1, 'Username is required'),
    password: z.string().min(1, 'Password is required'),
  })

  const { username, password } = registerBodySchema.parse(request.body)

  const signinUseCase = makeSigninUseCase()
  const user = await signinUseCase.handler(username)

  const passwordMatch = await compare(password, user.password)

  if (!passwordMatch) {
    throw new InvalidCredentialsError()
  }

  const token = await reply.jwtSign({ username })

  return reply.status(200).send({ token })
}
