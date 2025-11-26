import { Slug } from '@/domain/forum/enterprise/entities/value-objects/slug'
import { AppModule } from '@/infra/app.module'
import { DatabaseModule } from '@/infra/database/database.module'
import { INestApplication } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { Test } from '@nestjs/testing'
import request from 'supertest'
import { AnswerFactory } from 'test/factories/make-answer'
import { AnswerCommentFactory } from 'test/factories/make-answer-comment'
import { QuestionFactory } from 'test/factories/make-question'
import { StudentFactory } from 'test/factories/make-student'

describe('Fetch Comments Answer (E2E)', () => {
  let app: INestApplication
  let studentFactory: StudentFactory
  let questionFactory: QuestionFactory
  let answerFactory: AnswerFactory
  let answerComment: AnswerCommentFactory
  let jwt: JwtService

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule, DatabaseModule],
      providers: [StudentFactory,
        QuestionFactory, AnswerCommentFactory, AnswerFactory]
    }).compile()

    app = moduleRef.createNestApplication()

    jwt = moduleRef.get(JwtService)
    studentFactory = moduleRef.get(StudentFactory)
    questionFactory = moduleRef.get(QuestionFactory)
    answerFactory = moduleRef.get(AnswerFactory)
    answerComment = moduleRef.get(AnswerCommentFactory)

    await app.init()
  })

  test('[GET] /answers:id/comments', async () => {
    const user = await studentFactory.makePrismaStudent({ name: 'Alexandre' })

    const accessToken = jwt.sign({ sub: user.id.toString() })

    const question = await questionFactory.makePrismaQuestion({
      slug: Slug.create('question-01'),
      title: 'question 01',
      authorId: user.id,
    })

    const answer = await answerFactory.makePrismaAnswer({
      authorId: user.id,
      questionId: question.id,
    })

    await Promise.all([
      answerComment.makePrismaAnswerComment({
        content: 'Comment 01',
        authorId: user.id,
        answerId: answer.id,
      }),
      answerComment.makePrismaAnswerComment({
        content: 'Comment 02',
        authorId: user.id,
        answerId: answer.id,
      }),
      answerComment.makePrismaAnswerComment({
        content: 'Comment 03',
        authorId: user.id,
        answerId: answer.id,
      }),
    ])

    const answerId = answer.id.toString()

    const response = await request(app.getHttpServer())
      .get(`/answers/${answerId}/comments`)
      .set('Authorization', `Bearer ${accessToken}`)
      .send()

    expect(response.statusCode).toBe(200)

    expect(response.body).toEqual({
      comments: expect.arrayContaining(
        [
          expect.objectContaining({ content: 'Comment 01', authorName: 'Alexandre' }),
          expect.objectContaining({ content: 'Comment 02', authorName: 'Alexandre' }),
          expect.objectContaining({ content: 'Comment 03', authorName: 'Alexandre' }),
        ]
      ),
    })
  })
})
