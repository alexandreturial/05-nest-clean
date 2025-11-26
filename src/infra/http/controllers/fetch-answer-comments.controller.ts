import { BadRequestException, Controller, Get, Param, Query, UseGuards } from '@nestjs/common'
import { ZodValidationPipe } from '@/infra/http/pipes/zod-validation-pipe'
import z from 'zod'
import { FetchAnswerCommentsUsecase } from '@/domain/forum/application/use-case/fetch-asnwer-commnets'
import { CommentWithAuthorPresenter } from '../presenters/comment-with-author-presenter'
import { log } from 'console'

const pageQueryParamSchema = z.string()
  .optional()
  .default('1')
  .transform(Number)
  .pipe(z.number().min(1))


type PageQueryParamSchema = z.infer<typeof pageQueryParamSchema>

const queryValidationPipe = new ZodValidationPipe(pageQueryParamSchema)

@Controller('/answers/:id/comments')
export class FetchAnswerCommentsCommentController {
  constructor(private fetchAnswerCommentsComments: FetchAnswerCommentsUsecase) { }

  @Get()
  async handle(
    @Query('page', queryValidationPipe) page: PageQueryParamSchema,
    @Param('id') answerId: string
  ) {
    const result = await this.fetchAnswerCommentsComments.execute({
      answerId,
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
