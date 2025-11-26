import { Either, right } from '@/core/either'
import { QuestionsCommentsRepository } from '../repositories/question-comment-repository'
import { Injectable } from '@nestjs/common'
import { CommentWithAuthor } from '../../enterprise/entities/value-objects/comment-with-author'

interface FetchQuestionCommentUsecaseCaseRequest {
  page: number
  questionId: string
}

type FetchQuestionCommentUsecaseResponse = Either<
  null,
  {
    comments: CommentWithAuthor[]
  }
>

@Injectable()
export class FetchQuestionCommentsUsecase {
  constructor(private questionCommentRepository: QuestionsCommentsRepository) { }

  async execute({
    questionId,
    page,
  }: FetchQuestionCommentUsecaseCaseRequest): Promise<FetchQuestionCommentUsecaseResponse> {
    const comments =
      await this.questionCommentRepository.findByAuthorIdWithAuthor(questionId, {
        page,
      })

    return right({
      comments,
    })
  }
}
