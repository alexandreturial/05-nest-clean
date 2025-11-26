import { Slug } from '@/domain/forum/enterprise/entities/value-objects/slug'
import { AppModule } from '@/infra/app.module'
import { DatabaseModule } from '@/infra/database/database.module'
import { INestApplication } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { Test } from '@nestjs/testing'
import { log } from 'console'
import request from 'supertest'
import { QuestionFactory } from 'test/factories/make-question'
import { QuestionCommentFactory } from 'test/factories/make-question-comment'
import { StudentFactory } from 'test/factories/make-student'

describe('Fetch Comments Question (E2E)', () => {
  let app: INestApplication
  let studentFactory: StudentFactory
  let questionFactory: QuestionFactory
  let questionComment: QuestionCommentFactory
  let jwt: JwtService

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule, DatabaseModule],
      providers: [StudentFactory,
        QuestionFactory, QuestionCommentFactory,]
    }).compile()

    app = moduleRef.createNestApplication()

    jwt = moduleRef.get(JwtService)
    studentFactory = moduleRef.get(StudentFactory)
    questionFactory = moduleRef.get(QuestionFactory)
    questionComment = moduleRef.get(QuestionCommentFactory)

    await app.init()
  })

  test('[GET] / questions:id/comments', async () => {
    const user = await studentFactory.makePrismaStudent({ name: 'Alexandre' })

    const accessToken = jwt.sign({ sub: user.id.toString() })

    const question = await questionFactory.makePrismaQuestion({
      slug: Slug.create('question-01'),
      title: 'question 01',
      authorId: user.id,
    })

    await Promise.all([
      questionComment.makePrismaQuestionComment({
        content: 'Comment 01',
        authorId: user.id,
        questionId: question.id,
      }),
      questionComment.makePrismaQuestionComment({
        content: 'Comment 02',
        authorId: user.id,
        questionId: question.id,
      }),
      questionComment.makePrismaQuestionComment({
        content: 'Comment 03',
        authorId: user.id,
        questionId: question.id,
      }),
    ])

    const questionId = question.id.toString()

    const response = await request(app.getHttpServer())
      .get(`/questions/${questionId}/comments`)
      .set('Authorization', `Bearer ${accessToken}`)
      .send()



    expect(response.statusCode).toBe(200)

    expect(response.body).toEqual({
      comments:
        expect.arrayContaining(
          [
            expect.objectContaining({ content: 'Comment 01', authorName: 'Alexandre' }),
            expect.objectContaining({ content: 'Comment 02', authorName: 'Alexandre' }),
            expect.objectContaining({ content: 'Comment 03', authorName: 'Alexandre' }),
          ]
        ),
    })
  })
})
