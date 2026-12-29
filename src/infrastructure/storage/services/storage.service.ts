import { S3Client } from '@aws-sdk/client-s3';
import { Injectable } from '@nestjs/common';
import { config } from 'src/config';

@Injectable()
export class StorageService {
  readonly client = new S3Client({
    endpoint: config.storage.endpoint,
    region: config.storage.region,
    credentials: config.storage.credentials,
    forcePathStyle: true,
    requestChecksumCalculation: 'WHEN_REQUIRED',
  });

  onModuleDestroy() {
    this.client.destroy();
  }
}
