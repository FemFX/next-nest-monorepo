import { Module } from '@nestjs/common';
import { S3Module } from '../../../providers/s3/s3.module';
import { AttachmentsController } from './attachments';
import { AuditTrailsController } from './audit-trails';

@Module({
	imports: [S3Module],
	controllers: [AttachmentsController, AuditTrailsController],
})
export class PolymorphicModule {}
