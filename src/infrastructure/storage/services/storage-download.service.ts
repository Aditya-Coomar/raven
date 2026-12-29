import { GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { Injectable } from '@nestjs/common';
import { config } from 'src/config';
import { StorageService } from './storage.service';

@Injectable()
export class StorageDownloadService {
  constructor(private readonly storage: StorageService) {}

  download(key: string) {
    return this.storage.client.send(
      new GetObjectCommand({ Bucket: config.storage.bucket, Key: key }),
    );
  }

  getDownloadUrl(key: string) {
    const command = new GetObjectCommand({
      Bucket: config.storage.bucket,
      Key: key,
    });
    return getSignedUrl(this.storage.client, command, {
      expiresIn: config.storage.signedUrlTtlSeconds,
    });
  }
}
