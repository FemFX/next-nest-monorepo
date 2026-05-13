import {
	Body,
	Controller,
	Delete,
	Get,
	Inject,
	Param,
	ParseEnumPipe,
	ParseIntPipe,
	Patch,
	Post,
	Query,
} from '@nestjs/common';
import { ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import {
	AttachmentableEntity,
	FinancialAccountType,
	PlanPaymentType,
} from '@prisma/client';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { createMany } from 'src/libs/prisma';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	CreatePlanPaymentDto,
	CreatePlanPaymentsDto,
	PlanPaymentEntity,
	SplitPlanPaymentDto,
	UpdatePlanPaymentDto,
	mapPlanPayment,
	planPaymentInclude,
} from './plan-payments.models';

@ApiTags('plan-payments')
@Controller('plan-payments')
export class PlanPaymentsController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	/**
	 * Список опции
	 *
	 * @remarks Получение плановых платежей в формате ключ-значение (value-content).
	 */
	@ApiQuery({
		name: 'type',
		required: false,
		enum: PlanPaymentType,
		enumName: 'PlanPaymentType',
		description: 'Тип платежа',
	})
	@Get('options')
	async getPlanPaymentsOptions(
		@Query('type', new ParseEnumPipe(PlanPaymentType, { optional: true }))
		type?: PlanPaymentType,
	) {
		return this.prismaService.planPayment
			.findMany({
				where: { type },
				select: { id: true, title: true },
			})
			.then((planPayments) =>
				planPayments.map((planPayment) => ({
					value: planPayment.id.toString(),
					content: planPayment.title,
				})),
			);
	}

	/**
	 * Список
	 *
	 * @remarks Получение плановых платежей.
	 */
	@ApiQuery({
		name: 'projectId',
		required: false,
		type: Number,
		description: 'Идентификатор проекта',
	})
	@ApiQuery({
		name: 'architecturalProjectId',
		required: false,
		type: Number,
		description: 'Идентификатор архитектурного проекта',
	})
	@ApiQuery({
		name: 'projectContractId',
		required: false,
		type: Number,
		description: 'Идентификатор договора подряда',
	})
	@ApiQuery({
		name: 'projectAgreementId',
		required: false,
		type: Number,
		description: 'Идентификатор дополнительного соглашения',
	})
	@ApiQuery({
		name: 'architecturalProjectContractId',
		required: false,
		type: Number,
		description: 'Идентификатор договора на оказание услуг проектирования',
	})
	@ApiQuery({
		name: 'workActId',
		required: false,
		type: Number,
		description: 'Идентификатор акта на выполнение работ',
	})
	@ApiQuery({
		name: 'financialAccountId',
		required: false,
		type: Number,
		description: 'Идентификатор финансового счета',
	})
	@ApiQuery({
		name: 'articleId',
		required: false,
		type: Number,
		description: 'Идентификатор финансовой статьи',
	})
	@ApiQuery({
		name: 'orderId',
		required: false,
		type: Number,
		description: 'Идентификатор заказа на снабжение',
	})
	@ApiQuery({
		name: 'financialAccountType',
		required: false,
		enum: FinancialAccountType,
		enumName: 'FinancialAccountType',
		description: 'Тип счета',
	})
	@Get()
	async getPlanPayments(
		@Query('projectId', new ParseIntPipe({ optional: true })) projectId:
			| number
			| undefined,
		@Query('architecturalProjectId', new ParseIntPipe({ optional: true }))
		architecturalProjectId: number | undefined,
		@Query('projectContractId', new ParseIntPipe({ optional: true }))
		projectContractId: number | undefined,
		@Query('projectAgreementId', new ParseIntPipe({ optional: true }))
		projectAgreementId: number | undefined,
		@Query(
			'architecturalProjectContractId',
			new ParseIntPipe({ optional: true }),
		)
		architecturalProjectContractId: number | undefined,
		@Query('orderId', new ParseIntPipe({ optional: true })) orderId:
			| number
			| undefined,
		@Query('workActId', new ParseIntPipe({ optional: true })) workActId:
			| number
			| undefined,
		@Query('financialAccountId', new ParseIntPipe({ optional: true }))
		financialAccountId: number | undefined,
		@Query('articleId', new ParseIntPipe({ optional: true })) articleId:
			| number
			| undefined,
		@Query(
			'financialAccountType',
			new ParseEnumPipe(FinancialAccountType, { optional: true }),
		)
		financialAccountType: FinancialAccountType | undefined,
	): Promise<PlanPaymentEntity[]> {
		return this.prismaService.planPayment
			.findMany({
				where: {
					projectId,
					architecturalProjectId,
					projectContractId,
					projectAgreementId,
					architecturalProjectContractId,
					supplyOrderId: orderId,
					workActId,
					articleId,
					accountId: financialAccountId,
					account: financialAccountType
						? { type: financialAccountType }
						: undefined,
				},
				orderBy: { date: 'asc' },
				include: planPaymentInclude,
			})
			.then((planPayments) => planPayments.map(mapPlanPayment));
	}

	/**
	 * Найти
	 *
	 * @remarks Поиск конкретной плановый платеж по идентификатору.
	 */
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор планового платежа',
		required: true,
		example: 1,
	})
	@Get(':id')
	async getPlanPayment(
		@Param('id', ParseIntPipe) id: number,
	): Promise<PlanPaymentEntity> {
		return this.prismaService.planPayment
			.findUniqueOrThrow({ where: { id }, include: planPaymentInclude })
			.then(mapPlanPayment);
	}

	/**
	 * Создать
	 *
	 * @remarks Создание нового планового платежа.
	 */
	@Post()
	async createPlanPayment(
		@Body() data: CreatePlanPaymentDto,
	): Promise<PlanPaymentEntity> {
		return this.prismaService.planPayment
			.create({
				data: {
					...data,
					attachments: createMany(
						data.attachments?.map((attachment) => ({
							...attachment,
							entity: AttachmentableEntity.PlanPayment,
						})),
					),
				},
				include: planPaymentInclude,
			})
			.then(mapPlanPayment);
	}

	/**
	 * Создать несколько
	 *
	 * @remarks Создание нескольких плановых платежей.
	 */
	@Post('bulk')
	async createPlanPayments(
		@Body() data: CreatePlanPaymentsDto,
	): Promise<PlanPaymentEntity[]> {
		return this.prismaService
			.$transaction(async (tx) => {
				return Promise.all(
					data.map((item) =>
						tx.planPayment.create({
							data: {
								...item,
								attachments: createMany(
									item.attachments?.map((attachment) => ({
										...attachment,
										entity: AttachmentableEntity.PlanPayment,
									})),
								),
							},
							include: planPaymentInclude,
						}),
					),
				);
			})
			.then((planPayments) => planPayments.map(mapPlanPayment));
	}

	/**
	 * Разбить
	 *
	 * @remarks Разбить плановый платеж на несколько по идентификатору.
	 */
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор планового платежа',
		required: true,
		example: 1,
	})
	@Post(':id/split')
	async splitPlanPayment(
		@Param('id', ParseIntPipe) id: number,
		@Body() parts: SplitPlanPaymentDto,
	) {
		return this.prismaService
			.$transaction(async (tx) => {
				const planPayment = await tx.planPayment.update({
					where: { id },
					data: {
						amount: parts[0],
					},
					include: {
						...planPaymentInclude,
						attachments: {
							select: {
								title: true,
								objectId: true,
								order: true,
							},
						},
					},
				});

				const createdPlanPayments = await Promise.all(
					parts.slice(1).map((amount) =>
						tx.planPayment.create({
							data: {
								amount,
								type: planPayment.type,
								date: planPayment.date,
								title: planPayment.title,
								description: planPayment.description,
								accountId: planPayment.accountId,
								counterpartyId: planPayment.counterpartyId,
								articleId: planPayment.articleId,
								architecturalProjectId: planPayment.architecturalProjectId,
								projectAgreementId: planPayment.projectAgreementId,
								architecturalProjectContractId:
									planPayment.architecturalProjectContractId,
								supplyOrderId: planPayment.supplyOrderId,
								workActId: planPayment.workActId,
								projectContractId: planPayment.projectContractId,
								projectId: planPayment.projectId,
								attachments: createMany(
									planPayment.attachments?.map((attachment) => ({
										title: attachment.title,
										objectId: attachment.objectId,
										order: attachment.order,
										entity: AttachmentableEntity.PlanPayment,
									})),
								),
							},
							include: planPaymentInclude,
						}),
					),
				);
				return [planPayment, ...createdPlanPayments];
			})
			.then((planPayments) => planPayments.map(mapPlanPayment));
	}

	/**
	 * Обновить
	 *
	 * @remarks Обновление существующего планового платежа.
	 */
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор планового платежа',
		required: true,
		example: 1,
	})
	@Patch(':id')
	async updatePlanPayment(
		@Param('id', ParseIntPipe) id: number,
		@Body() data: UpdatePlanPaymentDto,
	): Promise<PlanPaymentEntity> {
		return this.prismaService.planPayment
			.update({ where: { id }, data, include: planPaymentInclude })
			.then(mapPlanPayment);
	}

	/**
	 * Удалить
	 *
	 * @remarks Удаление планового платежа.
	 */
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор планового платежа',
		required: true,
		example: 1,
	})
	@Delete(':id')
	async deletePlanPayment(
		@Param('id', ParseIntPipe) id: number,
	): Promise<PlanPaymentEntity> {
		return this.prismaService.planPayment
			.delete({ where: { id }, include: planPaymentInclude })
			.then(mapPlanPayment);
	}
}
