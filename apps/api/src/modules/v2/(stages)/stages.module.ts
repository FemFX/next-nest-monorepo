import { Module } from '@nestjs/common';
import { StageWorksController } from './stage-works';
import { StagesController } from './stages';

@Module({
	controllers: [StageWorksController, StagesController],
})
export class StagesModule {}
