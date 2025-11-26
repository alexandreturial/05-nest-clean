import { BadRequestException, Controller, Get, Param, Query, UseGuards } from '@nestjs/common'
import { ZodValidationPipe } from '@/infra/http/pipes/zod-validation-pipe'
import z from 'zod'
import { FetchQuestionCommentsUsecase } from '@/domain/forum/application/use-case/fetch-question-comments'
import { CommentWithAuthorPresenter } from '../presenters/comment-with-author-presenter'

const pageQueryParamSchema = z.string()
  .optional()
  .default('1')
  .transform(Number)
  .pipe(z.number().min(1))


type PageQueryParamSchema = z.infer<typeof pageQueryParamSchema>

const queryValidationPipe = new ZodValidationPipe(pageQueryParamSchema)

@Controller('/questions/:id/comments')
export class FetchQuestionCommentController {
  constructor(private fetchQuestionComments: FetchQuestionCommentsUsecase) { }

  @Get()
  async handle(
    @Query('page', queryValidationPipe) page: PageQueryParamSchema,
    @Param('id') questionId: string
  ) {
    const result = await this.fetchQuestionComments.execute({
      questionId,
      page
    })

    if (result.isLeft()) {
      throw new BadRequestException()
    }

    const comments = result.value.comments;

    return {
      comments: comments.map(CommentWithAuthorPresenter.toHTTP),
    }
  }
}
