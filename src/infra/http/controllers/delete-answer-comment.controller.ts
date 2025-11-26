import { BadRequestException, Controller, Delete, HttpCode, Param, } from '@nestjs/common'
import { CurrentUser } from '@/infra/auth/current-user-decorator'
import { userPayload } from '@/infra/auth/jwt.strategy'
import { DeleteAnswerCommentUsecase } from '@/domain/forum/application/use-case/delete-answer-comment'


@Controller('/answers/comment/:id')
export class DeleteAnswerCommentController {
  constructor(private deleteAnswerComment: DeleteAnswerCommentUsecase) { }

  @Delete()
  @HttpCode(204)
  async handle(
    @CurrentUser() user: userPayload,
    @Param('id') answerCommentId: string,
  ) {
    const userId = user.sub

    const result = await this.deleteAnswerComment.execute({
      answerCommentId,
      authorId: userId,
    })

    if (result.isLeft()) {
      throw new BadRequestException()
    }
  }

}
