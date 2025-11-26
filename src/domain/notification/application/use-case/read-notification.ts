import { Either, left, right } from '@/core/either'
import { Notification } from '../../enterprise/entities/notification'
import { NotificationsRepository } from '../repository/notification-repository'
import { ResourceNotFoundError } from '@/core/errors/errors/resource-not-found-error'
import { NotAllowedError } from '@/core/errors/errors/not-allowed-error'
import { Injectable } from '@nestjs/common'

interface ReadNotificationUsecaseRequest {
  recipientId: string
  notificationId: string
}

type ReadNotificationUsecaseResponse = Either<
  ResourceNotFoundError | NotAllowedError,
  {
    notification: Notification
  }
>

@Injectable()
export class ReadNotificationUsecase {
  constructor(private notificationsRepository: NotificationsRepository) { }

  async execute({
    notificationId,
    recipientId,
  }: ReadNotificationUsecaseRequest): Promise<ReadNotificationUsecaseResponse> {
    const notification = await this.notificationsRepository.findById(
      notificationId,
    )

    if (!notification) {
      return left(new ResourceNotFoundError())
    }

    if (recipientId !== notification.recipientId.toString()) {
      return left(new NotAllowedError())
    }

    notification.read()

    await this.notificationsRepository.save(notification)
    return right({
      notification,
    })
  }
}
