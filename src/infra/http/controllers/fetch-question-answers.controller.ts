import { BadRequestException, Controller, Get, Param, Query, UseGuards } from '@nestjs/common'
import { ZodValidationPipe } from '@/infra/http/pipes/zod-validation-pipe'
import z from 'zod'
import { FetchQuestionAnswersUsecase } from '@/domain/forum/application/use-case/fetch-question-answers'
import { AnswerPresenter } from '../presenters/answer-presente'

const pageQueryParamSchema = z.string()
  .optional()
  .default('1')
  .transform(Number)
  .pipe(z.number().min(1))




type PageQueryParamSchema = z.infer<typeof pageQueryParamSchema>

const queryValidationPipe = new ZodValidationPipe(pageQueryParamSchema)

@Controller('/questions/:id/answers')
export class FetchQuestionAnswerController {
  constructor(private fetchQuestionAnswers: FetchQuestionAnswersUsecase) { }

  @Get()
  async handle(
    @Query('page', queryValidationPipe) page: PageQueryParamSchema,
    @Param('id') questionId: string
  ) {
    const result = await this.fetchQuestionAnswers.execute({
      questionId,
      page
    })

    if (result.isLeft()) {
      throw new BadRequestException()
    }

    const answers = result.value.answers;

    return {
      answers: answers.map(AnswerPresenter.toHTTP),
    }
  }
}
