import { IncomingHttpHeaders } from 'node:http';
import { parseUserAgent } from '@manage-easy/user-agent';
import { Inject, Injectable } from '@nestjs/common';
import { PlatformType } from '@prisma/client';
import geoip from 'geoip-lite';
import { CustomPrismaService } from 'nestjs-prisma';
import { generateIdFromEntropySize } from 'src/libs/crypto';
import { TimeSpan } from 'src/libs/time-span';
import { ExtendedPrismaClient } from 'src/providers/prisma/prisma';
import { sessionExpiresIn } from '../auth/lib/constants';
import { SessionEntity, mapSession, sessionInclude } from './entities';
import {
	SessionUserEntity,
	mapSessionUser,
	sessionUserSelect,
} from './entities/session-user.entity';

@Injectable()
export class SessionsService {
	constructor(
		@Inject('PrismaService')
		private readonly prismaService: CustomPrismaService<ExtendedPrismaClient>,
	) {}

	public async createSession({
		headers,
		ip,
		userId,
	}: {
		headers: IncomingHttpHeaders;
		ip: string | undefined;
		userId: number;
	}) {
		return this.prismaService.client.session.create({
			data: {
				userId,
				...(await getUASessionData(headers, ip)),
				id: await generateIdFromEntropySize(25),
				expiresAt: createDate(sessionExpiresIn),
			},
		});
	}

	public async getUserSessions(userId: number) {
		return this.prismaService.client.session
			.findMany({
				where: { userId, expiresAt: { gt: new Date() } },
				include: sessionInclude,
			})
			.then((sessions) =>
				sessions.map((session) => mapSession({ ...session, fresh: false })),
			);
	}

	public async invalidateSession(
		sessionId: string,
		userId: number,
	): Promise<void> {
		await this.prismaService.client.session
			.delete({
				where: { id: sessionId, userId },
			})
			.catch(() => {
				// ignore if session id is invalid
			});
	}

	public async invalidateUserSessions(
		userId: number,
		currentSessionId: string,
	): Promise<void> {
		await this.prismaService.client.session.deleteMany({
			where: {
				userId,
				id: { not: currentSessionId },
			},
		});
	}

	public async validateSession(
		sessionId: string,
	): Promise<SessionEntity | null> {
		// const cachedSession = await this.cacheManager.get<SessionEntity>(
		// 	`session:${sessionId}`,
		// );
		// if (cachedSession) return cachedSession;

		const session = await this.prismaService.client.$transaction(async (tx) => {
			const session = await tx.session.findUnique({
				where: { id: sessionId },
				include: sessionInclude,
			});
			if (!session) {
				return null;
			}

			if (!isWithinExpirationDate(session.expiresAt)) {
				await tx.session.delete({ where: { id: sessionId } }).catch(() => {
					// ignore if session id is invalid
				});
				return null;
			}

			let fresh = false;
			let expiresAt = session.expiresAt;

			const halfLifeDate = new Date(
				session.expiresAt.getTime() - sessionExpiresIn.milliseconds() / 2,
			);

			if (!isWithinExpirationDate(halfLifeDate)) {
				expiresAt = createDate(sessionExpiresIn);
				await tx.session.update({
					where: { id: session.id },
					data: { expiresAt },
				});
				fresh = true;
			}

			return mapSession({
				...session,
				expiresAt,
				fresh,
			});
		});

		// if (session) {
		// 	await this.cacheManager.set(
		// 		`session:${sessionId}`,
		// 		{ ...session, fresh: false },
		// 		5 * 60 * 1000,
		// 	);
		// }
		return session;
	}

	public async getSessionUserByChatId(
		chatId: number,
	): Promise<SessionUserEntity | null> {
		return this.prismaService.client.user
			.findUnique({
				where: {
					telegramChatId: chatId.toString(),
				},
				select: sessionUserSelect,
			})
			.then((user) => (user ? mapSessionUser(user) : null));
	}
}

// Utils

function createDate(timeSpan: TimeSpan) {
	return new Date(Date.now() + timeSpan.milliseconds());
}

function isWithinExpirationDate(date: Date) {
	return Date.now() < date.getTime();
}

async function getUASessionData(
	headers: IncomingHttpHeaders,
	ip: string | undefined,
) {
	const formattedHeaders = Object.fromEntries(
		Object.entries(headers).map(([key, value]) => [
			key,
			Array.isArray(value) ? value.join(', ') : value || '',
		]),
	);
	const geo = ip ? geoip.lookup(ip) : undefined;
	const ua = await parseUserAgent(headers['user-agent'], formattedHeaders, ip, {
		country: geo?.country,
		region: geo?.country,
		city: geo?.city,
	});
	return {
		userAgent: ua.ua,
		userAgentDetails: {
			browser: ua.browser,
			device: ua.device,
			engine: ua.engine,
			os: ua.os,
			cpu: ua.cpu,
		} as PrismaJson.UserAgentDetails,
		platform:
			ua.platform === 'browser'
				? PlatformType.Browser
				: ua.platform === 'ios'
					? PlatformType.iOS
					: PlatformType.Browser,
		ip: ua.ip === '::1' ? undefined : ua.ip,
		city: ua.city,
		country: ua.country,
	};
}
