import { Inject, Injectable } from '@nestjs/common';
import { OAuthProvider } from '@prisma/client';
import { CustomPrismaService } from 'nestjs-prisma';
import { ExtendedPrismaClient } from 'src/providers/prisma/prisma';
import { mapOAuthAccount } from './entities';

@Injectable()
export class OAuthAccountsService {
	constructor(
		@Inject('PrismaService')
		private readonly prismaService: CustomPrismaService<ExtendedPrismaClient>,
	) {}

	async findMany(userId: number) {
		return this.prismaService.client.oAuthAccount
			.findMany({
				where: { userId },
			})
			.then((oAuthAccounts) => oAuthAccounts.map(mapOAuthAccount));
	}

	async create(data: {
		providerId: OAuthProvider;
		providerUserId: string;
		userId: number;
		payload: PrismaJson.OAuthAccountPayload;
	}) {
		return this.prismaService.client.oAuthAccount
			.create({ data })
			.then(mapOAuthAccount);
	}

	async delete(providerId: OAuthProvider, providerUserId: string) {
		return this.prismaService.client.oAuthAccount
			.delete({
				where: {
					providerId_providerUserId: {
						providerId,
						providerUserId,
					},
				},
			})
			.then(mapOAuthAccount);
	}
}
