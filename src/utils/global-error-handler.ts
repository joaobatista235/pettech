import { FastifyReply, FastifyRequest } from 'fastify'
import { z, ZodError } from 'zod'
import { env } from '@/env'

interface ErrorHandlerMap {
  [key: string]: (
    error: Error | ZodError,
    request: FastifyRequest,
    reply: FastifyReply,
  ) => void
}

export const errorHandlerMap: ErrorHandlerMap = {
  ZodError: (error, _, reply) => {
    return reply.status(400).send({
      message: 'Validation Error',
      ...(error instanceof ZodError ? { errors: z.treeifyError(error) } : {}),
    })
  },
  ResourceNotFoundError: (error, _, reply) => {
    return reply.status(404).send({ message: error.message })
  },
  InvalidCredentialsError: (error, _, reply) => {
    return reply.status(401).send({ message: error.message })
  },
  default: (error: Error, _: FastifyRequest, reply: FastifyReply) => {
    if (env.ENV === 'development') console.error(error)
    return reply.status(500).send({ message: 'Internal Server Error' })
  },
}

export const globalErrorHandler = (
  error: Error,
  _: FastifyRequest,
  reply: FastifyReply,
) => {
  if (env.ENV === 'development') console.error(error)

  const handler = errorHandlerMap[error.constructor.name]

  if (handler) return handler(error, _, reply)

  return reply.status(500).send({ message: 'Internal Server Error' })
}
