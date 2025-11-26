import { Either, left, right } from '@/core/either'
import { Injectable } from '@nestjs/common'
import { Student } from '../../enterprise/entities/student'
import { StudentsRepository } from '../repositories/students-repository'
import { HashGenerator } from '../cryptography/hash-generator'
import { StudentsAlreadyExistsError } from './errors/student-already-exists-error'

interface RegisterStudentUsecaseRequest {
  name: string
  email: string
  password: string
}

type RegisterStudentUsecaseResponse = Either<
  StudentsAlreadyExistsError,
  {
    student: Student
  }
>
@Injectable()
export class RegisterStudentUsecase {
  constructor(private studentsRepository: StudentsRepository, private hashGenerator: HashGenerator) { }

  async execute({
    name,
    email,
    password,
  }: RegisterStudentUsecaseRequest): Promise<RegisterStudentUsecaseResponse> {

    const studentWithSameEmail = await this.studentsRepository.findByEmail(email)

    if (studentWithSameEmail) {
      return left(new StudentsAlreadyExistsError(name))
    }

    const hashedPassword = await this.hashGenerator.hash(password)

    const student = Student.create({
      name,
      email,
      password: hashedPassword,
    })

    await this.studentsRepository.create(student)
    return right({
      student,
    })
  }
}
