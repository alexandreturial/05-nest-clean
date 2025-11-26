import { InMemoryQuestionCommentsRepository } from 'test/repositories/in-memory-question-comments-repository'
import { makeQuestionComment } from 'test/factories/make-question-comment'
import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { NotAllowedError } from '@/core/errors/errors/not-allowed-error'
import { DeleteQuestionCommentUsecase } from './delete-question-comment'
import { InMemoryStudentRepository } from 'test/repositories/in-memory-students-repository'

let inMemoryQuestionCommentsRepository: InMemoryQuestionCommentsRepository
let inMemoryStudentRepository: InMemoryStudentRepository
let sut: DeleteQuestionCommentUsecase

describe('Delete Question commentt', () => {
  beforeEach(() => {
    inMemoryStudentRepository = new InMemoryStudentRepository()
    inMemoryQuestionCommentsRepository =
      new InMemoryQuestionCommentsRepository(
        inMemoryStudentRepository
      )
    sut = new DeleteQuestionCommentUsecase(inMemoryQuestionCommentsRepository)
  })

  it('should be able to delete a question commnet ', async () => {
    const question = makeQuestionComment()

    await inMemoryQuestionCommentsRepository.create(question)

    await sut.execute({
      questionCommentId: question.id.toString(),
      authorId: question.authorId.toString(),
    })

    expect(inMemoryQuestionCommentsRepository.items).toHaveLength(0)
  })

  it('should not be able to delete another user question commnet ', async () => {
    const question = makeQuestionComment({
      authorId: new UniqueEntityID('question-1'),
    })

    await inMemoryQuestionCommentsRepository.create(question)

    const result = await sut.execute({
      questionCommentId: question.id.toString(),
      authorId: 'question-2',
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(NotAllowedError)
  })
})
