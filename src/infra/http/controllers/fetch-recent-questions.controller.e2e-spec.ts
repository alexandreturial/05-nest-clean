import { Slug } from '@/domain/forum/enterprise/entities/value-objects/slug'
import { AppModule } from '@/infra/app.module'
import { DatabaseModule } from '@/infra/database/database.module'
import { INestApplication } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { Test } from '@nestjs/testing'
import request from 'supertest'
import { QuestionFactory } from 'test/factories/make-question'
import { StudentFactory } from 'test/factories/make-student'

describe('Fetch recent Question (E2E)', () => {
  let app: INestApplication
  let studentFactory: StudentFactory
  let questionFactory: QuestionFactory
  let jwt: JwtService

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule, DatabaseModule],
      providers: [StudentFactory,
        QuestionFactory,]
    }).compile()

    app = moduleRef.createNestApplication()

    jwt = moduleRef.get(JwtService)
    studentFactory = moduleRef.get(StudentFactory)
    questionFactory = moduleRef.get(QuestionFactory)

    await app.init()
  })

  test('[GET] / questions', async () => {
    const user = await studentFactory.makePrismaStudent()

    const accessToken = jwt.sign({ sub: user.id.toString() })



    await Promise.all([
      questionFactory.makePrismaQuestion({
        title: 'question 01',
        slug: Slug.create('question-01'),
        authorId: user.id,
      }),
      questionFactory.makePrismaQuestion({
        title: 'question 02',
        slug: Slug.create('question-02'),
        authorId: user.id,
      }),
      await questionFactory.makePrismaQuestion({
        slug: Slug.create('question-01'),
        title: 'question 03',
        authorId: user.id,
      }),
    ])



    const response = await request(app.getHttpServer())
      .get('/questions')
      .set('Authorization', `Bearer ${accessToken}`)
      .send()

    expect(response.statusCode).toBe(200)

    expect(response.body).toEqual({
      questions: expect.arrayContaining(
        [
          expect.objectContaining({ title: 'question 01' }),
          expect.objectContaining({ title: 'question 02' }),
          expect.objectContaining({ title: 'question 03' }),
        ]
      ),
    })
  })
})
