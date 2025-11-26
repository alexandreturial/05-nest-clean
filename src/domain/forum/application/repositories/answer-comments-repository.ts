import { PaginationParams } from '@/core/repositories/pagination-params'
import { AnswerComment } from '../../enterprise/entities/answer-comment'
import { CommentWithAuthor } from '../../enterprise/entities/value-objects/comment-with-author'

export abstract class AnswerCommentRepository {

  abstract findManyByAnswerIdWithAuthor(
    answerId: string,
    params: PaginationParams,
  ): Promise<CommentWithAuthor[]>

  //==================================================================================================================
  abstract create(AnswerComment: AnswerComment): Promise<void>

  abstract findById(id: string): Promise<AnswerComment | null>

  abstract delete(questionComment: AnswerComment): Promise<void>

  abstract findManyByAnswerId(
    qustionId: string,
    params: PaginationParams,
  ): Promise<AnswerComment[]>

}
