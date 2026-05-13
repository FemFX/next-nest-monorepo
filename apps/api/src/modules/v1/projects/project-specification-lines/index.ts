import { Module } from '@nestjs/common';
import { S3Module } from '../../../../providers/s3/s3.module';
import { ProjectSpecificationLinesController } from './controller';

@Module({
	imports: [S3Module],
	controllers: [ProjectSpecificationLinesController],
})
export class ProjectSpecificationLinesModule {}
