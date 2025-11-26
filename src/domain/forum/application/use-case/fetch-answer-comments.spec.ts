import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { makeAnswerComment } from 'test/factories/make-answer-comment'
import { FetchAnswerCommentsUsecase } from './fetch-asnwer-commnets'
import { InMemoryAnswerCommentsRepository } from 'test/repositories/in-memory-answers-comments-reopository'
import { InMemoryStudentRepository } from 'test/repositories/in-memory-students-repository'
import { makeStudent } from 'test/factories/make-student'

let inMemoryAnswerCommentRepository: InMemoryAnswerCommentsRepository
let inMemoryStudentRepository: InMemoryStudentRepository

let sut: FetchAnswerCommentsUsecase

describe('Fetch Answer answers', () => {
  beforeEach(() => {
    inMemoryStudentRepository = new InMemoryStudentRepository()
    inMemoryAnswerCommentRepository = new InMemoryAnswerCommentsRepository(inMemoryStudentRepository)
    sut = new FetchAnswerCommentsUsecase(inMemoryAnswerCommentRepository)
  })

  it('should be able to fetch answers comments', async () => {

    const student = makeStudent({ name: 'Alexandre' });

    inMemoryStudentRepository.items.push(student)


    const answer1 = makeAnswerComment({
      authorId: student.id,
      answerId: new UniqueEntityID('answer-1'),

    });
    const answer2 = makeAnswerComment({
      authorId: student.id,
      answerId: new UniqueEntityID('answer-1'),
    });
    const answer3 = makeAnswerComment({
      authorId: student.id,
      answerId: new UniqueEntityID('answer-1'),
    });

    inMemoryAnswerCommentRepository.create(
      answer1
    )
    inMemoryAnswerCommentRepository.create(
      answer2
    )
    inMemoryAnswerCommentRepository.create(
      answer3
    )

    const result = await sut.execute({
      answerId: 'answer-1',
      page: 1,
    })

    expect(result.value?.comments).toHaveLength(3)
    expect(result.value?.comments).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          commentId: answer1.id,
          author: 'Alexandre'
        }),
        expect.objectContaining({
          commentId: answer2.id,
          author: 'Alexandre'
        }),
        expect.objectContaining({
          commentId: answer3.id,
          author: 'Alexandre'
        }),
      ]),
    )
  })

  it('should be able to fetch paginated answers comments', async () => {
    const student = makeStudent({ name: 'Alexandre' });

    inMemoryStudentRepository.items.push(student)

    for (let i = 1; i <= 22; i++) {
      inMemoryAnswerCommentRepository.create(
        makeAnswerComment({
          authorId: student.id,
          answerId: new UniqueEntityID('answer-1'),
        }),
      )
    }

    const result = await sut.execute({
      answerId: 'answer-1',
      page: 2,
    })

    expect(result.value?.comments).toHaveLength(2)
  })
})
