import { Encrypter } from "@/domain/forum/application/cryptography/encrypter";
import { Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";


@Injectable()
export class JwrEncrypter implements Encrypter {
  constructor(private jwrSerice: JwtService) { }

  async encrypt(payload: Record<string, unknown>): Promise<string> {
    return this.jwrSerice.signAsync(payload)
  }

}