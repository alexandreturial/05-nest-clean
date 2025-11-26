import { DeleteAnswerCommentUsecase } from './delete-answer-comment'
import { makeAnswerComment } from 'test/factories/make-answer-comment'
import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { InMemoryAnswerCommentsRepository } from 'test/repositories/in-memory-answers-comments-reopository'
import { NotAllowedError } from '@/core/errors/errors/not-allowed-error'
import { InMemoryStudentRepository } from 'test/repositories/in-memory-students-repository'

let inMemoryAnswerCommentsRepository: InMemoryAnswerCommentsRepository
let inMemoryStudentRepository: InMemoryStudentRepository
let sut: DeleteAnswerCommentUsecase

describe('Delete Answer commentt', () => {
  beforeEach(() => {
    inMemoryStudentRepository = new InMemoryStudentRepository()
    inMemoryAnswerCommentsRepository = new InMemoryAnswerCommentsRepository(
      inMemoryStudentRepository,
    )
    sut = new DeleteAnswerCommentUsecase(inMemoryAnswerCommentsRepository)
  })

  it('should be able to delete a answer commnet ', async () => {
    const answer = makeAnswerComment()

    await inMemoryAnswerCommentsRepository.create(answer)

    await sut.execute({
      answerCommentId: answer.id.toString(),
      authorId: answer.authorId.toString(),
    })

    expect(inMemoryAnswerCommentsRepository.items).toHaveLength(0)
  })

  it('should not be able to delete another user answer commnet ', async () => {
    const answer = makeAnswerComment({
      authorId: new UniqueEntityID('answer-1'),
    })

    await inMemoryAnswerCommentsRepository.create(answer)
    const result = await sut.execute({
      answerCommentId: answer.id.toString(),
      authorId: 'answer-2',
    })
    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(NotAllowedError)
  })
})
