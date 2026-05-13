import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { HealthCheck } from '@nestjs/terminus';
import { AppService } from './app.service';

@Controller()
export class AppController {
	constructor(private readonly appService: AppService) {}

	/** Статус */
	@ApiTags('availability')
	@Get('health')
	@HealthCheck({ swaggerDocumentation: false })
	async health() {
		return this.appService.health();
	}
}
