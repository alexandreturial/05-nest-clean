import { Either, right } from '@/core/either'
import { Notification } from '../../enterprise/entities/notification'
import { NotificationsRepository } from '../repository/notification-repository'
import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { Injectable } from '@nestjs/common'


export interface SendNotificationUsecaseRequest {
  recipientId: string
  title: string
  content: string
}

export type SendNotificationUsecaseResponse = Either<
  null,
  {
    notification: Notification
  }
>

@Injectable()
export class SendNotificationUsecase {
  constructor(private notificationsRepository: NotificationsRepository) { }

  async execute({
    recipientId,
    title,
    content,
  }: SendNotificationUsecaseRequest): Promise<SendNotificationUsecaseResponse> {
    const notification = Notification.create({
      recipientId: new UniqueEntityID(recipientId),
      title,
      content,
    })

    await this.notificationsRepository.create(notification)
    return right({
      notification,
    })
  }
}
