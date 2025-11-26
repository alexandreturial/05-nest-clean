import { InMemoryAttachmentRepository } from 'test/repositories/in-memory-attachment-repository'
import { UploadAndCreateAttachmentUsecase } from './upload-and-create-attachment'
import { FakeUploader } from '../storage/fake-uploader'
import { InvalidAttachmentType } from './errors/invalid-attachment-type'

let inMemoryAttachmentRepository: InMemoryAttachmentRepository
let fakeUploader: FakeUploader
let sut: UploadAndCreateAttachmentUsecase

describe('upload and create attachment', () => {
  beforeEach(() => {
    inMemoryAttachmentRepository =
      new InMemoryAttachmentRepository()
    fakeUploader = new FakeUploader()


    sut = new UploadAndCreateAttachmentUsecase(inMemoryAttachmentRepository, fakeUploader)
  })

  it('should be able to upload and create an attachment', async () => {
    const result = await sut.execute({
      fileName: 'sample-upload.png',
      fileType: 'image/png',
      body: Buffer.from(''),
    })

    expect(result.isRight()).toBe(true)
    expect(result.value).toEqual({
      attachment: inMemoryAttachmentRepository.items[0]
    })
    expect(fakeUploader.uploads).toHaveLength(1)
    expect(fakeUploader.uploads[0]).toEqual(
      expect.objectContaining({ fileName: 'sample-upload.png' })
    )

  })


  it('should not be able to upload an attachment with invalid type', async () => {
    const result = await sut.execute({
      fileName: 'sample-upload.mp3',
      fileType: 'audio/mpeg',
      body: Buffer.from(''),
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(InvalidAttachmentType)


  })
})
