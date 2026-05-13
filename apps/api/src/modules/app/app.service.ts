import { Inject, Injectable } from '@nestjs/common';
import {
	DiskHealthIndicator,
	HealthCheckService,
	MemoryHealthIndicator,
	PrismaHealthIndicator,
} from '@nestjs/terminus';
import { CustomPrismaService } from 'nestjs-prisma';
import { ExtendedPrismaClient } from 'src/providers/prisma/prisma';

@Injectable()
export class AppService {
	constructor(
		private readonly healthService: HealthCheckService,
		@Inject('PrismaService')
		private readonly prismaService: CustomPrismaService<ExtendedPrismaClient>,
		private readonly dbIndicator: PrismaHealthIndicator,
		private readonly diskIndicator: DiskHealthIndicator,
		private readonly memoryIndicator: MemoryHealthIndicator,
	) {}

	async health() {
		return this.healthService.check([
			() => this.dbIndicator.pingCheck('database', this.prismaService.client),
			() =>
				this.diskIndicator.checkStorage('storage', {
					path: '/',
					thresholdPercent: 0.5,
				}),
			() => this.memoryIndicator.checkHeap('memory', 300 * 1024 * 1024), // 300 mb
		]);
	}
}
