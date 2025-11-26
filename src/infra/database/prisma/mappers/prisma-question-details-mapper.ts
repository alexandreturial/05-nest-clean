import { UniqueEntityID } from "@/core/entities/unique-entity-id";
import { QuestionDetails } from "@/domain/forum/enterprise/entities/value-objects/question-details";
import { Slug } from "@/domain/forum/enterprise/entities/value-objects/slug";
import { Question as PrismaQuestion, User as PrismaUser, Attachment as PrismaAttachment, Prisma } from "@prisma/client";
import { PrismaAttachmentMapper } from "./prisma-attachment-mapper";

type PrismaQuestionDetails = PrismaQuestion & {
  author: PrismaUser,
  Attachments: PrismaAttachment[]
}

export class PrismaQuestionDetailsMapper {
  static toDomain(raw: PrismaQuestionDetails): QuestionDetails {
    return QuestionDetails.create(
      {
        questionId: new UniqueEntityID(raw.id),
        authorId: new UniqueEntityID(raw.authorId),
        author: raw.author.name,
        content: raw.content,
        title: raw.title,
        slug: Slug.create(raw.slug),
        bestAnswerId: raw.bestAnswerId ? new UniqueEntityID(raw.bestAnswerId) : null,
        attachments: raw.Attachments.map(PrismaAttachmentMapper.toDomain),
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,

      },
    );
  }

}