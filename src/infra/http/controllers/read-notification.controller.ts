import { BadRequestException, Controller, HttpCode, Param, Patch, } from '@nestjs/common'
import { ReadNotificationUsecase } from '@/domain/notification/application/use-case/read-notification';
import { CurrentUser } from '@/infra/auth/current-user-decorator';
import { userPayload } from '@/infra/auth/jwt.strategy';


@Controller('/notifications/:notificationId/read')
export class ReadNotificationCotroller {
  constructor(private readNotifications: ReadNotificationUsecase) { }

  @Patch()
  @HttpCode(204)
  async handle(
    @CurrentUser() user: userPayload,
    @Param('notificationId') notificationId: string) {
    const result = await this.readNotifications.execute({
      notificationId,
      recipientId: user.sub,
    })

    if (result.isLeft()) {
      throw new BadRequestException()

    }

  }
}
