import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Type } from '@sinclair/typebox';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { idParam } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	ArchitecturalProjectMemberEntity,
	CreateArchitecturalProjectMemberDto,
	UpdateArchitecturalProjectMemberDto,
	architecturalProjectMemberInclude,
} from './models';

@ApiTags('architectural-project-members')
@Controller('/architectural-projects')
export class ArchitecturalProjectMembersController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/:projectId/members',
		summary: 'Список',
		validate: {
			response: {
				schema: Type.Array(ArchitecturalProjectMemberEntity),
			},
			request: [idParam({ name: 'projectId' })],
		},
	})
	async getArchitecturalProjectMembers(projectId: number) {
		return this.prismaService.architecturalProjectMember.findMany({
			where: { architecturalProjectId: projectId },
			include: architecturalProjectMemberInclude,
		});
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/:projectId/members/:userId',
		summary: 'Найти',
		validate: {
			response: {
				name: 'ArchitecturalProjectMemberEntity',
				schema: ArchitecturalProjectMemberEntity,
			},
			request: [idParam({ name: 'projectId' }), idParam({ name: 'userId' })],
		},
	})
	async getArchitecturalProjectMember(projectId: number, userId: number) {
		return this.prismaService.architecturalProjectMember.findUniqueOrThrow({
			where: {
				userId_architecturalProjectId: {
					userId,
					architecturalProjectId: projectId,
				},
			},
			include: architecturalProjectMemberInclude,
		});
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/:projectId/members',
		summary: 'Создать',
		validate: {
			response: {
				name: 'ArchitecturalProjectMemberEntity',
				schema: ArchitecturalProjectMemberEntity,
			},
			request: [
				idParam({ name: 'projectId' }),
				{
					type: 'body',
					name: 'CreateArchitecturalProjectMemberDto',
					schema: CreateArchitecturalProjectMemberDto,
				},
			],
		},
	})
	async createArchitecturalProjectMember(
		projectId: number,
		data: typeof CreateArchitecturalProjectMemberDto.static,
	) {
		return this.prismaService.architecturalProjectMember.create({
			data: { ...data, architecturalProjectId: projectId },
			include: architecturalProjectMemberInclude,
		});
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/:projectId/members/:userId',
		summary: 'Обновить',
		validate: {
			response: {
				name: 'ArchitecturalProjectMemberEntity',
				schema: ArchitecturalProjectMemberEntity,
			},
			request: [
				idParam({ name: 'projectId' }),
				idParam({ name: 'userId' }),
				{
					type: 'body',
					name: 'UpdateArchitecturalProjectMemberDto',
					schema: UpdateArchitecturalProjectMemberDto,
				},
			],
		},
	})
	async updateArchitecturalProjectMember(
		projectId: number,
		userId: number,
		data: typeof UpdateArchitecturalProjectMemberDto.static,
	) {
		return this.prismaService.architecturalProjectMember.update({
			where: {
				userId_architecturalProjectId: {
					userId,
					architecturalProjectId: projectId,
				},
			},
			include: architecturalProjectMemberInclude,
			data,
		});
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/:projectId/members/:userId',
		summary: 'Удалить',
		validate: {
			response: {
				name: 'ArchitecturalProjectMemberEntity',
				schema: ArchitecturalProjectMemberEntity,
			},
			request: [idParam({ name: 'projectId' }), idParam({ name: 'userId' })],
		},
	})
	async deleteArchitecturalProjectMember(projectId: number, userId: number) {
		return this.prismaService.architecturalProjectMember.delete({
			where: {
				userId_architecturalProjectId: {
					userId,
					architecturalProjectId: projectId,
				},
			},
			include: architecturalProjectMemberInclude,
		});
	}
}
