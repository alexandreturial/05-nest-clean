import { Slug } from '@/domain/forum/enterprise/entities/value-objects/slug'
import { AppModule } from '@/infra/app.module'
import { DatabaseModule } from '@/infra/database/database.module'
import { INestApplication } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { Test } from '@nestjs/testing'
import request from 'supertest'
import { AnswerFactory } from 'test/factories/make-answer'
import { QuestionFactory } from 'test/factories/make-question'
import { StudentFactory } from 'test/factories/make-student'

describe('Fetch Answer Question (E2E)', () => {
  let app: INestApplication
  let studentFactory: StudentFactory
  let questionFactory: QuestionFactory
  let answerFactory: AnswerFactory
  let jwt: JwtService

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule, DatabaseModule],
      providers: [StudentFactory,
        QuestionFactory, AnswerFactory,]
    }).compile()

    app = moduleRef.createNestApplication()

    jwt = moduleRef.get(JwtService)
    studentFactory = moduleRef.get(StudentFactory)
    questionFactory = moduleRef.get(QuestionFactory)
    answerFactory = moduleRef.get(AnswerFactory)

    await app.init()
  })

  test('[GET] / questions', async () => {
    const user = await studentFactory.makePrismaStudent()

    const accessToken = jwt.sign({ sub: user.id.toString() })

    const question = await questionFactory.makePrismaQuestion({
      slug: Slug.create('question-01'),
      title: 'question 01',
      authorId: user.id,
    })

    await Promise.all([
      answerFactory.makePrismaAnswer({
        content: 'Answer 01',
        authorId: user.id,
        questionId: question.id,
      }),
      answerFactory.makePrismaAnswer({
        content: 'Answer 02',
        authorId: user.id,
        questionId: question.id,
      }),
      answerFactory.makePrismaAnswer({
        content: 'Answer 03',
        authorId: user.id,
        questionId: question.id,
      }),
    ])

    const questionId = question.id.toString()

    const response = await request(app.getHttpServer())
      .get(`/questions/${questionId}/answers`)
      .set('Authorization', `Bearer ${accessToken}`)
      .send()

    expect(response.statusCode).toBe(200)

    expect(response.body).toEqual({
      answers: expect.arrayContaining(
        [
          expect.objectContaining({ content: 'Answer 01' }),
          expect.objectContaining({ content: 'Answer 02' }),
          expect.objectContaining({ content: 'Answer 03' }),
        ]
      ),
    })
  })
})
