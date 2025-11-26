import { AppModule } from '@/infra/app.module'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { INestApplication } from '@nestjs/common'
import { Test } from '@nestjs/testing'
import request from 'supertest'

describe('Create Account (E2E)', () => {
  let app: INestApplication
  let primsa: PrismaService

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile()

    app = moduleRef.createNestApplication()

    primsa = moduleRef.get(PrismaService)

    await app.init()
  })

  test('[POST] / account', async () => {
    const response = await request(app.getHttpServer()).post('/accounts').send({
      name: 'Jhon Doe',
      email: 'jhonDOe@email.com',
      password: '123456',
    })

    expect(response.statusCode).toBe(201)

    const userOnDatabase = primsa.user.findUnique({
      where: {
        email: 'jhonDOe@email.com',
      },
    })

    expect(userOnDatabase).toBeTruthy()
  })
})
