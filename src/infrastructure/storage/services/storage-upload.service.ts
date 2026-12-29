import { PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { Injectable } from '@nestjs/common';
import { config } from 'src/config';
import { StorageService } from './storage.service';

@Injectable()
export class StorageUploadService {
  constructor(private readonly storage: StorageService) {}

  upload(key: string, body: Buffer, contentType?: string) {
    return this.storage.client.send(
      new PutObjectCommand({
        Bucket: config.storage.bucket,
        Key: key,
        Body: body,
        ContentType: contentType,
      }),
    );
  }

  getUploadUrl(key: string, contentType?: string) {
    const command = new PutObjectCommand({
      Bucket: config.storage.bucket,
      Key: key,
      ContentType: contentType,
    });
    return getSignedUrl(this.storage.client, command, {
      expiresIn: config.storage.signedUrlTtlSeconds,
      signableHeaders: contentType ? new Set(['content-type']) : undefined,
    });
  }
}
