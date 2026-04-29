import { PersonRepository } from '@/repositories/pg/person.repository'
import { CreatePersonUseCase } from '../create-person'

export function makeCreatePersonUseCase() {
  const personRepository = new PersonRepository()
  return new CreatePersonUseCase(personRepository)
}
