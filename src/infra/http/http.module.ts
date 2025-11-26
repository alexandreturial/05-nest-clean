import { Module } from "@nestjs/common";
import { CreateAccountController } from "./controllers/create-account.controller";
import { AuthenticateController } from "./controllers/authenticate.controller";
import { CreateQuestionController } from "./controllers/create-question.controller";
import { FetchRecentQuestionController } from "./controllers/fetch-recent-questions.controller";
import { DatabaseModule } from "../database/database.module";
import { CreateQuestionUsecase } from "@/domain/forum/application/use-case/create-question";
import { FetchRecentQuestionsUsecase } from '@/domain/forum/application/use-case/fetch-recent-questions'
import { RegisterStudentUsecase } from "@/domain/forum/application/use-case/regitster-student";
import { AuthenticateStudentUseCase } from "@/domain/forum/application/use-case/authenticate-student";
import { cryptographyModule } from "../cryptography/cryptography.module";
import { GetQuestionBySlugController } from "./controllers/get-question-by-slug.controller";
import { GetQuestionBySlugUsecase } from "@/domain/forum/application/use-case/get-question-by-slug";
import { EditQuestionController } from "./controllers/edit-question.controller";
import { EditQuestionUsecase } from "@/domain/forum/application/use-case/edit-question";
import { DeleteQuestionController } from "./controllers/delete-question.controller";
import { DeleteQuestionUsecase } from "@/domain/forum/application/use-case/delete-question";
import { AnswerQuestionController } from "./controllers/answer-question.controller";
import { AnswerQuestionUsecase } from "@/domain/forum/application/use-case/answer-question";
import { EditAnswerController } from "./controllers/edit-answer.controller";
import { EditAnswerUsecase } from "@/domain/forum/application/use-case/edit-answer";
import { DeleteAnswerController } from "./controllers/delete-answer.controller";
import { DeleteAnswerUseCase } from "@/domain/forum/application/use-case/delete-answer";
import { ChooseQuestionBestAnswerController } from "./controllers/choose-question-best-answer.controller";
import { ChooseQuestionBestAnswerUsecase } from "@/domain/forum/application/use-case/choose-question-best-answer";
import { CommentOnQuestionUsecase } from "@/domain/forum/application/use-case/comment-on-question";
import { CommentOnQuestionController } from "./controllers/comment-on-question.controller";
import { DeleteQuestionCommentUsecase } from "@/domain/forum/application/use-case/delete-question-comment";
import { DeleteCommentController } from "./controllers/delete-question-comment.controller";
import { CommentOnAnswerUsecase } from "@/domain/forum/application/use-case/comment-on-answer";
import { CommentOnAnswerController } from "./controllers/comment-on-answer.controller";
import { DeleteAnswerCommentController } from "./controllers/delete-answer-comment.controller";
import { DeleteAnswerCommentUsecase } from "@/domain/forum/application/use-case/delete-answer-comment";
import { FetchQuestionAnswerController } from "./controllers/fetch-question-answers.controller";
import { FetchQuestionAnswersUsecase } from "@/domain/forum/application/use-case/fetch-question-answers";
import { FetchQuestionCommentsUsecase } from "@/domain/forum/application/use-case/fetch-question-comments";
import { FetchQuestionCommentController } from "./controllers/fetch-question-comments.controller";
import { FetchAnswerCommentsCommentController } from "./controllers/fetch-answer-comments.controller";
import { FetchAnswerCommentsUsecase } from "@/domain/forum/application/use-case/fetch-asnwer-commnets";
import { UploadAttachmentController } from "./controllers/upload-attachment.controller";
import { StorageModule } from "../storage/storage.module";
import { UploadAndCreateAttachmentUsecase } from "@/domain/forum/application/use-case/upload-and-create-attachment";
import { ReadNotificationCotroller } from "./controllers/read-notification.controller";
import { ReadNotificationUsecase } from "@/domain/notification/application/use-case/read-notification";

@Module({
  imports: [
    DatabaseModule, cryptographyModule, StorageModule
  ],
  controllers: [
    CreateAccountController,
    AuthenticateController,
    CreateQuestionController,
    FetchRecentQuestionController,
    GetQuestionBySlugController,
    EditQuestionController,
    FetchQuestionAnswerController,
    DeleteQuestionController,
    AnswerQuestionController,
    EditAnswerController,
    DeleteAnswerController,
    ChooseQuestionBestAnswerController,
    CommentOnQuestionController,
    DeleteCommentController,
    CommentOnAnswerController,
    DeleteAnswerCommentController,
    FetchQuestionCommentController,
    FetchAnswerCommentsCommentController,
    UploadAttachmentController,
    ReadNotificationCotroller,
  ],
  providers: [
    CreateQuestionUsecase,
    FetchRecentQuestionsUsecase,
    RegisterStudentUsecase,
    AuthenticateStudentUseCase,
    GetQuestionBySlugUsecase,
    EditQuestionUsecase,
    DeleteQuestionUsecase,
    FetchQuestionAnswersUsecase,
    AnswerQuestionUsecase,
    EditAnswerUsecase,
    DeleteAnswerUseCase,
    ChooseQuestionBestAnswerUsecase,
    CommentOnQuestionUsecase,
    DeleteQuestionCommentUsecase,
    CommentOnAnswerUsecase,
    DeleteAnswerCommentUsecase,
    FetchQuestionCommentsUsecase,
    FetchAnswerCommentsUsecase,
    UploadAndCreateAttachmentUsecase,
    ReadNotificationUsecase,
  ]
})
export class HttpModule {

}