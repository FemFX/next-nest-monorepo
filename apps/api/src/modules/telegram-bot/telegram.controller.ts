import { BadRequestException, Controller } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { HttpEndpoint } from 'nestjs-typebox';
import { AuthUser } from '../v1/auth/auth/decorators/user.decorator';
import type { SessionUserEntity } from '../v1/auth/sessions/entities/session-user.entity';
import { TelegramLinkDto } from './src/dto/telegram-link.dto';
import { TelegramTokenDto } from './src/dto/telegram-token.dto';
import { TelegramService } from './telegram.service';

@ApiTags('telegram')
@Controller('telegram')
export class TelegramController {
	constructor(private readonly telegramService: TelegramService) {}

	@HttpEndpoint({
		method: 'GET',
		path: 'link',
		summary: 'Получить ссылку',
		validate: {
			response: {
				name: 'TelegramLinkDto',
				schema: TelegramLinkDto,
			},
		},
	})
	async getTelegramLink(@AuthUser() user: SessionUserEntity) {
		if (user.telegramId) {
			throw new BadRequestException('Пользователь уже зарегистрирован');
		}

		const link = await this.telegramService.getLink(user.id);
		return { link };
	}

	@HttpEndpoint({
		method: 'POST',
		path: 'generate-token',
		summary: 'Получить токен',
		validate: {
			response: {
				name: 'TelegramTokenDto',
				schema: TelegramTokenDto,
			},
		},
	})
	async generateTelegramToken(@AuthUser() user: SessionUserEntity) {
		if (user.telegramId) {
			throw new BadRequestException('Пользователь уже зарегистрирован');
		}

		const token = await this.telegramService.generateToken(user.id);
		return { token };
	}
}
