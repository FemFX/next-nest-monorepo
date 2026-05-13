import { Module } from '@nestjs/common';
import { ProjectAgreementOnSpecificationLinesController } from './controller';

@Module({
	controllers: [ProjectAgreementOnSpecificationLinesController],
})
export class ProjectAgreementsOnSpecificationLinesModule {}
