import { Global, Module } from '@nestjs/common';
import {
  StorageDownloadService,
  StorageService,
  StorageUploadService,
} from './services';

@Global()
@Module({
  providers: [StorageService, StorageUploadService, StorageDownloadService],
  exports: [StorageService, StorageUploadService, StorageDownloadService],
})
export class StorageModule {}
