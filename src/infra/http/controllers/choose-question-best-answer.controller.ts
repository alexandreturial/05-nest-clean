import { BadRequestException, Controller, HttpCode, Param, Patch } from '@nestjs/common'
import { CurrentUser } from '@/infra/auth/current-user-decorator'
import { userPayload } from '@/infra/auth/jwt.strategy'
import z from 'zod'
import { ChooseQuestionBestAnswerUsecase } from '@/domain/forum/application/use-case/choose-question-best-answer'


@Controller('/answers/:answerId/choose-as-best')
export class ChooseQuestionBestAnswerController {
  constructor(private chooseQuestionBestAnswer: ChooseQuestionBestAnswerUsecase) { }

  @Patch()
  @HttpCode(204)
  async handle(
    @CurrentUser() user: userPayload,
    @Param('answerId') answerId: string,
  ) {
    const userId = user.sub

    const result = await this.chooseQuestionBestAnswer.execute({
      authorId: userId,
      answerId,
    })

    if (result.isLeft()) {
      throw new BadRequestException()
    }
  }

}
