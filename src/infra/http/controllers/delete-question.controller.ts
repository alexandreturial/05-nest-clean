import { BadRequestException, Controller, Delete, HttpCode, Param, } from '@nestjs/common'
import { CurrentUser } from '@/infra/auth/current-user-decorator'
import { userPayload } from '@/infra/auth/jwt.strategy'
import { DeleteQuestionUsecase } from '@/domain/forum/application/use-case/delete-question'


@Controller('/questions/:id')
export class DeleteQuestionController {
  constructor(private deleteQuestion: DeleteQuestionUsecase) { }

  @Delete()
  @HttpCode(204)
  async handle(
    @CurrentUser() user: userPayload,
    @Param('id') questionId: string,
  ) {
    const userId = user.sub

    const result = await this.deleteQuestion.execute({
      questionId,
      authorId: userId,
    })

    if (result.isLeft()) {
      throw new BadRequestException()
    }
  }

}
