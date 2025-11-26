import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { AnswersRepository } from '../repositories/answers-repository'
import { Either, left, right } from '@/core/either'
import { NotAllowedError } from '@/core/errors/errors/not-allowed-error'
import { AnswerCommentRepository } from '../repositories/answer-comments-repository'
import { AnswerComment } from '../../enterprise/entities/answer-comment'
import { Injectable } from '@nestjs/common'

interface CommentOnAnswerUsecaseRequest {
  authorId: string
  answerId: string
  content: string
}

type CommentOnAnswerUsecaseResponse = Either<
  NotAllowedError,
  {
    answerComment: AnswerComment
  }
>

@Injectable()
export class CommentOnAnswerUsecase {
  constructor(
    private answersRepository: AnswersRepository,
    private answerCommentRepository: AnswerCommentRepository,
  ) { }

  async execute({
    authorId,
    answerId,
    content,
  }: CommentOnAnswerUsecaseRequest): Promise<CommentOnAnswerUsecaseResponse> {

    const answer = await this.answersRepository.findById(answerId)

    if (!answer) {
      return left(new NotAllowedError())
    }

    const answerComment = AnswerComment.create({
      authorId: new UniqueEntityID(authorId),
      content,
      answerId: new UniqueEntityID(answerId),
    })


    await this.answerCommentRepository.create(answerComment)

    return right({
      answerComment,
    })
  }
}
