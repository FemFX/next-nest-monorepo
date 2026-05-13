import { Module } from '@nestjs/common';
import { S3Service } from 'src/providers/s3/s3.service';
import { DocumentTemplatesController } from './document-templates.controller';
import { DocumentTemplatesService } from './document-templates.service';

@Module({
	controllers: [DocumentTemplatesController],
	providers: [S3Service, DocumentTemplatesService],
	exports: [DocumentTemplatesService],
})
export class DocumentTemplatesModule {}
