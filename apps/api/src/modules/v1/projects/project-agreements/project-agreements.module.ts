import { Module } from '@nestjs/common';
import { DocumentTemplatesModule } from '../../../v3/document-templates';
import { ProjectAgreementsController } from './project-agreements.controller';

@Module({
	imports: [DocumentTemplatesModule],
	controllers: [ProjectAgreementsController],
})
export class ProjectAgreementsModule {}
