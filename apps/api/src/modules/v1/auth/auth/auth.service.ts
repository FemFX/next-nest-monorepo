import {
	BadRequestException,
	ForbiddenException,
	Inject,
	Injectable,
} from '@nestjs/common';
import { CustomPrismaService } from 'nestjs-prisma';
import { verifyPasswordHash } from 'src/libs/auth/password';
import { ExtendedPrismaClient } from 'src/providers/prisma/prisma';
import { SessionsService } from '../sessions/sessions.service';
import { SignInDto } from './dto';

@Injectable()
export class AuthService {
	constructor(
		@Inject('PrismaService')
		private readonly prismaService: CustomPrismaService<ExtendedPrismaClient>,
		private readonly sessionsService: SessionsService,
	) {}

	async signIn({ email, password }: typeof SignInDto.static) {
		const user = await this.prismaService.client.user.findUnique({
			where: { email },
		});
		if (!user || user.password === null) {
			throw new BadRequestException();
		}
		if (user.isBanned || user.isRestricted) {
			throw new ForbiddenException();
		}
		const validPassword = await verifyPasswordHash(password, user.password);
		if (!validPassword) {
			throw new BadRequestException();
		}
		return user.id;
	}

	async signOut(sessionId: string, userId: number) {
		await this.sessionsService.invalidateSession(sessionId, userId);
	}
}
