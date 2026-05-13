import { Module } from '@nestjs/common';
import { S3Module } from '../../../providers/s3/s3.module';
import { FilesController } from './files';
import { FoldersController } from './folders';
import { StorageController } from './storage';
import { StorageObjectsController } from './storage-objects';
import { StorageService } from './storage/storage.service';

@Module({
	imports: [S3Module],
	controllers: [
		FilesController,
		FoldersController,
		StorageController,
		StorageObjectsController,
	],
	providers: [StorageService],
})
export class StorageModule {}
