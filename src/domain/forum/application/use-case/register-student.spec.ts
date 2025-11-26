import { RegisterStudentUsecase } from './regitster-student'
import { InMemoryStudentRepository } from 'test/repositories/in-memory-students-repository'
import { FakeHasher } from 'test/cryptography/fake-hasher'

let inMemoryStudentRepository: InMemoryStudentRepository
let fakeHasher: FakeHasher
let sut: RegisterStudentUsecase

describe('Register student', () => {
  beforeEach(() => {
    inMemoryStudentRepository =
      new InMemoryStudentRepository()
    fakeHasher = new FakeHasher()

    sut = new RegisterStudentUsecase(inMemoryStudentRepository, fakeHasher)
  })

  it('should be able to register a new question', async () => {
    const result = await sut.execute({
      name: 'Jhon Doe',
      email: 'JhonDoe@mail.com',
      password: '123123',
    })

    expect(result.isRight()).toBe(true)
    expect(result.value).toEqual({
      student: inMemoryStudentRepository.items[0]
    })

  })

  it('should hash question password upon registration', async () => {
    const result = await sut.execute({
      name: 'Jhon Doe',
      email: 'JhonDoe@mail.com',
      password: '123123',
    })

    const hashedPassword = await fakeHasher.hash('123123')

    expect(result.isRight()).toBe(true)
    expect(inMemoryStudentRepository.items[0].password).toEqual(hashedPassword)

  })
})
