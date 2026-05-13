import { CACHE_MANAGER, Cache } from '@nestjs/cache-manager';
import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ConfigurationKey } from '@prisma/client';
import { Value } from '@sinclair/typebox/value';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { t } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import { SetSettingValueDto, SettingEntity } from './settings.models';

@ApiTags('settings')
@Controller('settings')
export class SettingsController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
		@Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '',
		summary: 'Список',
		validate: {
			response: { schema: t.Array(SettingEntity) },
		},
	})
	async getSettings() {
		const cacheKey = 'settings:all';
		const cached = await this.cacheManager.get(cacheKey);
		if (cached) {
			const parsed = Value.Parse(t.Array(SettingEntity), [], cached);
			if (parsed) return parsed;
		}

		const settings = await this.prismaService.setting.findMany();
		await this.cacheManager.set(cacheKey, settings, 15 * 60 * 1000);

		return settings;
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/:key',
		summary: 'Найти',
		validate: {
			response: { name: 'SettingEntity', schema: SettingEntity },
			request: [
				{
					name: 'key',
					type: 'param',
					schema: t.Reference<ConfigurationKey>('ConfigurationKey'),
				},
			],
		},
	})
	async getSetting(key: ConfigurationKey) {
		const cacheKey = `settings:${key}`;
		const cached = await this.cacheManager.get(cacheKey);
		if (cached) {
			const parsed = Value.Parse(SettingEntity, [], cached);
			if (parsed) return parsed;
		}

		const setting = await this.prismaService.setting.findUniqueOrThrow({
			where: { key },
		});
		await this.cacheManager.set(cacheKey, setting, 15 * 60 * 1000);

		return setting;
	}

	@HttpEndpoint({
		method: 'PUT',
		path: '/:key',
		summary: 'Установить значение',
		validate: {
			response: { name: 'SettingEntity', schema: SettingEntity },
			request: [
				{
					name: 'key',
					type: 'param',
					schema: t.Reference<ConfigurationKey>('ConfigurationKey'),
				},
				{
					type: 'body',
					name: 'SetSettingValueDto',
					schema: SetSettingValueDto,
				},
			],
		},
	})
	async setSettingValue(
		key: ConfigurationKey,
		data: typeof SetSettingValueDto.static,
	) {
		const updatedSetting = await this.prismaService.setting.update({
			where: { key },
			data,
		});

		await this.cacheManager.del(`settings:${key}`);
		await this.cacheManager.del('settings:all');

		return updatedSetting;
	}
}
