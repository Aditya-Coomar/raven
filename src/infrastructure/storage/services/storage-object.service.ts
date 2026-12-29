import {
  DeleteObjectCommand,
  HeadObjectCommand,
  NotFound,
} from '@aws-sdk/client-s3';
import { Injectable } from '@nestjs/common';
import { config } from 'src/config';

import { StorageService } from './storage.service';

@Injectable()
export class StorageObjectService {
  constructor(private readonly storage: StorageService) {}

  async exists(key: string) {
    try {
      await this.storage.client.send(
        new HeadObjectCommand({ Bucket: config.storage.bucket, Key: key }),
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
    return this.storage.client.send(
      new DeleteObjectCommand({ Bucket: config.storage.bucket, Key: key }),
    );
  }
}
