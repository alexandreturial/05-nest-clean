import { BadRequestException, Controller, Delete, HttpCode, Param, } from '@nestjs/common'
import { CurrentUser } from '@/infra/auth/current-user-decorator'
import { userPayload } from '@/infra/auth/jwt.strategy'
import { DeleteQuestionCommentUsecase } from '@/domain/forum/application/use-case/delete-question-comment'


@Controller('/questions/comment/:id')
export class DeleteCommentController {
  constructor(private deleteComment: DeleteQuestionCommentUsecase) { }

  @Delete()
  @HttpCode(204)
  async handle(
    @CurrentUser() user: userPayload,
    @Param('id') questionCommentId: string,
  ) {
    const userId = user.sub

    const result = await this.deleteComment.execute({
      questionCommentId,
      authorId: userId,
    })

    if (result.isLeft()) {
      throw new BadRequestException()
    }
  }

}
