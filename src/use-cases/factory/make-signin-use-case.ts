import { SigninUseCase } from '../signin'
import { UserRepository } from '@/repositories/pg/user.repository'

export function makeSigninUseCase() {
  const userRepository = new UserRepository()
  const signinUserCase = new SigninUseCase(userRepository)

  return signinUserCase
}
