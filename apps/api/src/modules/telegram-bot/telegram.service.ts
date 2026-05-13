import { randomBytes } from 'node:crypto';
import { Inject, Injectable } from '@nestjs/common';
import dayjs from 'dayjs';
import { CustomPrismaService } from 'nestjs-prisma';
import { ExtendedPrismaClient } from 'src/providers/prisma/prisma';

@Injectable()
export class TelegramService {
	constructor(
		@Inject('PrismaService')
		private readonly prismaService: CustomPrismaService<ExtendedPrismaClient>,
	) {}

	async getLink(userId: number) {
		const user = await this.prismaService.client.user.findUniqueOrThrow({
			where: {
				id: userId,
			},
		});
		if (user.telegramChatId) {
			return `https://t.me/${process.env.TELEGRAM_BOT_NAME}`;
		}

		const token = await this.generateToken(userId);

		return `https://t.me/${process.env.TELEGRAM_BOT_NAME}?start=${userId}:${token}`;
	}

	async generateToken(userId: number) {
		const user = await this.prismaService.client.user.findUniqueOrThrow({
			where: {
				id: userId,
			},
		});

		if (user.telegramToken && user.telegramTokenExpiresAt) {
			const tokenExpiresAt = dayjs(user.telegramTokenExpiresAt);
			if (dayjs().isBefore(tokenExpiresAt)) {
				return user.telegramToken;
			}
		}

		const newToken = randomBytes(32).toString('hex');
		const expiresAt = dayjs().add(1, 'hour').toDate();

		await this.prismaService.client.user.update({
			where: { id: userId },
			data: {
				telegramToken: newToken,
				telegramTokenExpiresAt: expiresAt,
			},
		});

		return newToken;
	}
}
