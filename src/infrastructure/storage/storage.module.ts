import { Global, Module } from '@nestjs/common';
import {
  StorageDownloadService,
  StorageObjectService,
  StorageService,
  StorageUploadService,
} from './services';

@Global()
@Module({
  providers: [
    StorageService,
    StorageUploadService,
    StorageDownloadService,
    StorageObjectService,
  ],
  exports: [
    StorageService,
    StorageUploadService,
    StorageDownloadService,
    StorageObjectService,
  ],
})
export class StorageModule {}
