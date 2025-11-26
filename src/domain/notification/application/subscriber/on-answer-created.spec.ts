import { makeAnswer } from 'test/factories/make-answer'
import { OnAnswerCreated } from './on-asnwer-created'
import { InMemoryAnswersRepository } from 'test/repositories/in-memory-answers-repository'
import { InMemoryAnswerAttachmentRepository } from 'test/repositories/in-memory-answer-attachment-repository'
import { InMemoryQuestionRepository } from 'test/repositories/in-memory-question-repository'
import { InMemoryQuestionAttachmentRepository } from 'test/repositories/in-memory-question-attachments-repository'
import {
  SendNotificationUsecase,
  SendNotificationUsecaseRequest,
  SendNotificationUsecaseResponse,
} from '../use-case/send-notification'
import { InMemoryNotificationRepository } from 'test/repositories/in-memory-notification-repository'
import { makeQuestion } from 'test/factories/make-question'
import { MockInstance } from 'vitest'
import { waitFor } from 'test/utils/wait-for'
import { InMemoryStudentRepository } from 'test/repositories/in-memory-students-repository'
import { InMemoryAttachmentRepository } from 'test/repositories/in-memory-attachment-repository'

let inMemoryQuestionAttachmentRepository: InMemoryQuestionAttachmentRepository
let inMemoryQuestionRepotory: InMemoryQuestionRepository
let inMemoryAnswersRepository: InMemoryAnswersRepository
let inMemoryAnswerAttachmentRepository: InMemoryAnswerAttachmentRepository
let inMemoryNotificationRepository: InMemoryNotificationRepository
let sendNotificationUsecase: SendNotificationUsecase
let inMemoryStudentRepository: InMemoryStudentRepository
let inMemotyAttachmentsRepository: InMemoryAttachmentRepository

let sendNotificationExcuteSpy: MockInstance<
  (
    request: SendNotificationUsecaseRequest,
  ) => Promise<SendNotificationUsecaseResponse>
>

describe('On Answer Created', () => {
  beforeEach(() => {
    inMemoryStudentRepository = new InMemoryStudentRepository()
    inMemotyAttachmentsRepository = new InMemoryAttachmentRepository()

    inMemoryQuestionAttachmentRepository =
      new InMemoryQuestionAttachmentRepository()
    inMemoryQuestionRepotory = new InMemoryQuestionRepository(
      inMemoryQuestionAttachmentRepository,
      inMemotyAttachmentsRepository,
      inMemoryStudentRepository,
    )
    inMemoryAnswerAttachmentRepository =
      new InMemoryAnswerAttachmentRepository()
    inMemoryAnswersRepository = new InMemoryAnswersRepository(
      inMemoryAnswerAttachmentRepository,
    )
    inMemoryNotificationRepository = new InMemoryNotificationRepository()
    sendNotificationUsecase = new SendNotificationUsecase(
      inMemoryNotificationRepository,
    )

    sendNotificationExcuteSpy = vi.spyOn(sendNotificationUsecase, 'execute')
    new OnAnswerCreated(inMemoryQuestionRepotory, sendNotificationUsecase)
  })

  it('Should send a notification when an asnwer is created', async () => {
    const question = makeQuestion()
    const answer = makeAnswer({ questionId: question.id })

    inMemoryQuestionRepotory.create(question)
    inMemoryAnswersRepository.create(answer)

    await waitFor(() => {
      expect(sendNotificationExcuteSpy).toHaveBeenCalled()
    })
  })
})
