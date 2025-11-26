import { BadRequestException, Controller, Get, Param, } from '@nestjs/common'
import { GetQuestionBySlugUsecase } from '@/domain/forum/application/use-case/get-question-by-slug';
import { QuestionDetailsPresenter } from '../presenters/question-detail-presenter';



@Controller('/questions/:slug')
export class GetQuestionBySlugController {
  constructor(private getQuestionBySlugs: GetQuestionBySlugUsecase) { }

  @Get()
  async handle(@Param('slug') slug: string) {
    const result = await this.getQuestionBySlugs.execute({
      slug
    })

    if (result.isLeft()) {
      throw new BadRequestException()

    }
    return {
      question: QuestionDetailsPresenter.toHTTP(result.value.question),
    }
  }
}
