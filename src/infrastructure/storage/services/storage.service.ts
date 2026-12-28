import {
  DeleteObjectCommand,
  HeadObjectCommand,
  NotFound,
  S3Client,
} from '@aws-sdk/client-s3';
import { Injectable } from '@nestjs/common';
import { config } from 'src/config';

@Injectable()
export class StorageService {
  readonly bucket = config.storage.bucket;
  readonly client = new S3Client({
    endpoint: config.storage.endpoint,
    region: config.storage.region,
    credentials: config.storage.credentials,
    forcePathStyle: true,
    requestChecksumCalculation: 'WHEN_REQUIRED',
  });

  async exists(key: string) {
    try {
      await this.client.send(
        new HeadObjectCommand({ Bucket: this.bucket, Key: key }),
      );
      return true;
    } catch (error) {
      if (error instanceof NotFound) {
        return false;
      }
      throw error;
    }
  }

  delete(key: string) {
    return this.client.send(
      new DeleteObjectCommand({ Bucket: this.bucket, Key: key }),
    );
  }

  onModuleDestroy() {
    this.client.destroy();
  }
}
