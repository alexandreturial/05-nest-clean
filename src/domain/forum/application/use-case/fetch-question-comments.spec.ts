import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { InMemoryQuestionCommentsRepository } from 'test/repositories/in-memory-question-comments-repository'
import { makeQuestionComment } from 'test/factories/make-question-comment'
import { FetchQuestionCommentsUsecase } from './fetch-question-comments'
import { InMemoryStudentRepository } from 'test/repositories/in-memory-students-repository'
import { makeStudent } from 'test/factories/make-student'

let inMemoryStudentRepository: InMemoryStudentRepository
let inMemoryQuestionCommentRepository: InMemoryQuestionCommentsRepository
let sut: FetchQuestionCommentsUsecase

describe('Fetch Question questions', () => {
  beforeEach(() => {
    inMemoryStudentRepository = new InMemoryStudentRepository()
    inMemoryQuestionCommentRepository = new InMemoryQuestionCommentsRepository(
      inMemoryStudentRepository,
    )
    sut = new FetchQuestionCommentsUsecase(
      inMemoryQuestionCommentRepository,
    )
  })

  it('should be able to fetch questions comments', async () => {
    const student = makeStudent({ name: 'Alexandre' });

    inMemoryStudentRepository.items.push(student)

    const commnet1 = makeQuestionComment({
      authorId: student.id,
      questionId: new UniqueEntityID('question-1'),
    });
    const commnet2 = makeQuestionComment({
      authorId: student.id,
      questionId: new UniqueEntityID('question-1'),
    });
    const commnet3 = makeQuestionComment({
      authorId: student.id,
      questionId: new UniqueEntityID('question-1'),
    });

    await inMemoryQuestionCommentRepository.create(commnet1)
    await inMemoryQuestionCommentRepository.create(commnet2)
    await inMemoryQuestionCommentRepository.create(commnet3)

    const result = await sut.execute({
      questionId: 'question-1',
      page: 1,
    })

    expect(result.value?.comments).toHaveLength(3)
    expect(result.value?.comments).toEqual(expect.arrayContaining([
      expect.objectContaining({ author: 'Alexandre', commentId: commnet1.id }),
      expect.objectContaining({ author: 'Alexandre', commentId: commnet2.id }),
      expect.objectContaining({ author: 'Alexandre', commentId: commnet3.id }),
    ]))
  })

  it('should be able to fetch paginated questions comments', async () => {

    const student = makeStudent();

    inMemoryStudentRepository.items.push(student)

    for (let i = 1; i <= 22; i++) {
      inMemoryQuestionCommentRepository.create(
        makeQuestionComment({
          authorId: student.id,
          questionId: new UniqueEntityID('question-1'),
        }),
      )
    }

    const result = await sut.execute({
      questionId: 'question-1',
      page: 2,
    })

    expect(result.value?.comments).toHaveLength(2)
  })
})
