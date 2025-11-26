import { Module } from "@nestjs/common";

import { HashGenerator } from "@/domain/forum/application/cryptography/hash-generator";
import { BcryptHasher } from "./bcrypt-hasher";
import { HashComparer } from "@/domain/forum/application/cryptography/hash-comparer";

import { Encrypter } from "@/domain/forum/application/cryptography/encrypter";
import { JwrEncrypter } from "./jwt-encryter";

@Module({
  providers: [
    {
      provide: Encrypter,
      useClass: JwrEncrypter,
    },
    {
      provide: HashGenerator,
      useClass: BcryptHasher
    },
    {
      provide: HashComparer,
      useClass: BcryptHasher
    }
  ],
  exports: [
    Encrypter,
    HashComparer,
    HashGenerator,
  ]
})
export class cryptographyModule {

}