import { Either, right } from '@/core/either'
import { AnswerCommentRepository } from '../repositories/answer-comments-repository'
import { Injectable } from '@nestjs/common'
import { CommentWithAuthor } from '../../enterprise/entities/value-objects/comment-with-author'

interface FetchAnswerCommentUsecaseCaseRequest {
  page: number
  answerId: string
}

type FetchAnswerCommentUsecaseResponse = Either<
  null,
  {
    comments: CommentWithAuthor[]
  }
>

@Injectable()
export class FetchAnswerCommentsUsecase {
  constructor(private answerCommentRepository: AnswerCommentRepository) { }

  async execute({
    answerId,
    page,
  }: FetchAnswerCommentUsecaseCaseRequest): Promise<FetchAnswerCommentUsecaseResponse> {
    const comments =
      await this.answerCommentRepository.findManyByAnswerIdWithAuthor(answerId, {
        page,
      })


    return right({
      comments,
    })
  }
}
