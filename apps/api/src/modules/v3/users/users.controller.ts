import {
	Body,
	Controller,
	Delete,
	Get,
	Inject,
	Param,
	ParseArrayPipe,
	ParseBoolPipe,
	ParseEnumPipe,
	ParseIntPipe,
	Patch,
	Post,
	Query,
} from '@nestjs/common';
import {
	ApiBadRequestResponse,
	ApiForbiddenResponse,
	ApiOkResponse,
	ApiParam,
	ApiQuery,
	ApiTags,
} from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { verifyPasswordHash } from 'src/libs/auth/password';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import { OptionsItemEntity } from '../../../v3/schemas/options-item';
import { AuthUser } from '../../v1/auth/auth/decorators/user.decorator';
import type { SessionUserEntity } from '../../v1/auth/sessions/entities/session-user.entity';
import {
	CannotChangePasswordException,
	InvalidCurrentPasswordException,
	MissingCurrentPasswordException,
} from './users.errors';
import {
	ChangePasswordDto,
	CreateUserDto,
	UpdateUserDto,
	UserEntity,
} from './users.models';

@ApiTags('users')
@Controller('users')
export class UsersController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	/**
	 * Список опций
	 *
	 * @remarks Получение пользователей в формате ключ-значение (value-content).
	 */
	@ApiQuery({
		name: 'excludeMe',
		required: false,
		type: Boolean,
		description: 'Исключить текущего пользователя из результатов',
	})
	@ApiQuery({
		name: 'excludeIDs',
		required: false,
		isArray: true,
		type: Number,
		description: 'Массив идентификаторов пользователей для исключения',
	})
	@ApiQuery({
		name: 'projectId',
		required: false,
		type: Number,
		description: 'Идентификатор проекта',
	})
	@ApiQuery({
		name: 'role',
		required: false,
		enum: Role,
		enumName: 'Role',
		description: 'Роль пользователя',
	})
	@Get('options')
	async getUsersOptions(
		@Query('excludeMe', new ParseBoolPipe({ optional: true })) excludeMe:
			| boolean
			| undefined,
		@Query('excludeIDs', new ParseArrayPipe({ items: Number, optional: true }))
		excludeIDs: number[] | undefined,
		@Query('projectId', new ParseIntPipe({ optional: true })) projectId:
			| number
			| undefined,
		@Query('role', new ParseEnumPipe(Role, { optional: true })) role:
			| Role
			| undefined,
		@AuthUser() user: SessionUserEntity,
	): Promise<OptionsItemEntity[]> {
		return this.prismaService.user.findOptions({
			exclude: [...(excludeMe ? [user.id] : []), ...(excludeIDs ?? [])],
			projectMember: projectId,
			role,
		});
	}

	/**
	 * Список
	 *
	 * @remarks Получение списка пользователей.
	 */
	@Get()
	@ApiQuery({
		name: 'excludeWithProjectId',
		required: false,
		type: Number,
		description:
			'Исключить пользователей, которые являются участником этого проекта',
	})
	@ApiQuery({
		name: 'excludeWithArchitecturalProjectId',
		required: false,
		type: Number,
		description:
			'Исключить пользователей, которые являются участником этого архитектурного проекта',
	})
	async getUsers(
		@Query('excludeWithProjectId', new ParseIntPipe({ optional: true }))
		excludeWithProjectId?: number,
		@Query(
			'excludeWithArchitecturalProjectId',
			new ParseIntPipe({ optional: true }),
		)
		excludeWithArchitecturalProjectId?: number,
	): Promise<UserEntity[]> {
		return this.prismaService.user.findMany({
			where: {
				projects: excludeWithProjectId
					? { none: { projectId: excludeWithProjectId } }
					: undefined,
				architecturalProjects: excludeWithArchitecturalProjectId
					? {
							none: {
								architecturalProjectId: excludeWithArchitecturalProjectId,
							},
						}
					: undefined,
			},
			orderBy: { id: 'desc' },
		});
	}

	/**
	 * Найти
	 *
	 * @remarks Поиск конкретного пользователя по идентификатору.
	 */
	@Get(':id')
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор пользователя',
		required: true,
		example: 1,
	})
	async getUser(@Param('id', ParseIntPipe) id: number): Promise<UserEntity> {
		return this.prismaService.user.findUniqueOrThrow({ where: { id } });
	}

	/**
	 * Создать
	 *
	 * @remarks Создание нового пользователя.
	 */
	@Post()
	async createUser(@Body() data: CreateUserDto): Promise<UserEntity> {
		return this.prismaService.user.create({ data });
	}

	/**
	 * Обновить
	 *
	 * @remarks Обновление существующего пользователя.
	 */
	@Patch(':id')
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор пользователя',
		required: true,
		example: 1,
	})
	async updateUser(
		@Param('id', ParseIntPipe) id: number,
		@Body() data: UpdateUserDto,
	): Promise<UserEntity> {
		return this.prismaService.user.update({ where: { id }, data });
	}

	/**
	 * Сменить пароль
	 *
	 * @remarks Смена пароля пользователя.
	 */
	@Patch(':id/password')
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор пользователя',
		required: true,
		example: 1,
	})
	@ApiOkResponse({
		description:
			'Пароль успешно изменён. Возвращает обновлённого пользователя.',
		type: UserEntity,
	})
	@ApiForbiddenResponse({
		description: `Ошибка прав доступа.
      Возникает, если пользователь пытается изменить чужой пароль,
      не имея прав администратора (CannotChangePasswordException).`,
	})
	@ApiBadRequestResponse({
		description: `Ошибка запроса.
      Возникает, если пользователь не является администратором и при этом не передан текущий пароль (MissingCurrentPasswordException)
      или текущий пароль неверен (InvalidCurrentPasswordException).`,
	})
	async changePassword(
		@Param('id', ParseIntPipe) id: number,
		@Body() data: ChangePasswordDto,
		@AuthUser() currentUser: SessionUserEntity,
	): Promise<UserEntity> {
		if (!currentUser.isAdmin && id !== currentUser.id) {
			throw new CannotChangePasswordException();
		}
		const user = await this.prismaService.user.findUniqueOrThrow({
			where: { id },
			select: { password: true },
		});
		if (!currentUser.isAdmin) {
			if (user.password && !data.password) {
				throw new MissingCurrentPasswordException();
			}
			if (user.password && data.password) {
				const validPassword = await verifyPasswordHash(
					data.password,
					user.password,
				);
				if (!validPassword) {
					throw new InvalidCurrentPasswordException();
				}
			}
		}

		return this.prismaService.user.update({
			where: { id },
			data: { password: data.newPassword },
		});
	}

	/**
	 * Удалить пароль
	 *
	 * @remarks Удаление пароля пользователя.
	 */
	@Delete(':id/password')
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор пользователя',
		required: true,
		example: 1,
	})
	async deletePassword(
		@Param('id', ParseIntPipe) id: number,
	): Promise<UserEntity> {
		return this.prismaService.user.update({
			where: { id },
			data: { password: null },
		});
	}

	/**
	 * Удалить
	 *
	 * @remarks Удаление пользователя.
	 */
	@Delete(':id')
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор пользователя',
		required: true,
		example: 1,
	})
	async deleteUser(@Param('id', ParseIntPipe) id: number): Promise<UserEntity> {
		return this.prismaService.user.delete({ where: { id } });
	}
}
