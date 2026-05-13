import {
	Body,
	Controller,
	Delete,
	Get,
	Inject,
	Param,
	ParseIntPipe,
	Patch,
	Post,
	Query,
} from '@nestjs/common';
import { ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { connect } from 'src/libs/prisma';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	CreatePaymentStageDto,
	CreatePaymentStagesDto,
	PaymentStageEntity,
	// SplitPaymentStageDto,
	UpdatePaymentStageDto,
	mapPaymentStage,
	paymentStageInclude,
} from './payment-stages.models';

@ApiTags('payment-stages')
@Controller('payment-stages')
export class PaymentStagesController {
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
	@Get('options')
	async getPaymentStagesOptions(
		@Query('projectId', new ParseIntPipe({ optional: true })) projectId:
			| number
			| undefined,
		@Query('architecturalProjectId', new ParseIntPipe({ optional: true }))
		architecturalProjectId: number | undefined,
	) {
		return this.prismaService.paymentStage
			.findMany({
				where: {
					projectId,
					architecturalProjectId,
				},
				select: { id: true, title: true },
			})
			.then((paymentStages) =>
				paymentStages.map((paymentStage) => ({
					value: paymentStage.id.toString(),
					content: paymentStage.title,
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
	@Get()
	async getPaymentStages(
		@Query('projectId', new ParseIntPipe({ optional: true })) projectId:
			| number
			| undefined,
		@Query('architecturalProjectId', new ParseIntPipe({ optional: true }))
		architecturalProjectId: number | undefined,
	): Promise<PaymentStageEntity[]> {
		return this.prismaService.paymentStage
			.findMany({
				where: {
					projectId,
					architecturalProjectId,
				},
				orderBy: { date: 'asc' },
				include: paymentStageInclude,
			})
			.then((PaymentStages) => PaymentStages.map(mapPaymentStage));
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
	async getPaymentStage(
		@Param('id', ParseIntPipe) id: number,
	): Promise<PaymentStageEntity> {
		return this.prismaService.paymentStage
			.findUniqueOrThrow({ where: { id }, include: paymentStageInclude })
			.then(mapPaymentStage);
	}

	/**
	 * Создать
	 *
	 * @remarks Создание нового планового платежа.
	 */
	@Post()
	async createPaymentStage(
		@Body() {
			projectId,
			architecturalProjectId,
			projectStages,
			...data
		}: CreatePaymentStageDto,
	): Promise<PaymentStageEntity> {
		return this.prismaService.paymentStage
			.create({
				data: {
					...data,
					project: connect(projectId),
					architecturalProject: connect(architecturalProjectId),
				},
				include: paymentStageInclude,
			})
			.then(mapPaymentStage);
	}

	/**
	 * Создать несколько
	 *
	 * @remarks Создание нескольких плановых платежей.
	 */
	@Post('bulk')
	async createPaymentStages(
		@Body() data: CreatePaymentStagesDto,
	): Promise<PaymentStageEntity[]> {
		return this.prismaService
			.$transaction(async (tx) => {
				return Promise.all(
					data.map(
						({ architecturalProjectId, projectId, projectStages, ...item }) =>
							tx.paymentStage.create({
								data: {
									...item,
									project: connect(projectId),
									architecturalProject: connect(architecturalProjectId),
								},
								include: paymentStageInclude,
							}),
					),
				);
			})
			.then((paymentStages) => paymentStages.map(mapPaymentStage));
	}

	/**
	 * Разбить
	 *
	 * @remarks Разбить плановый платеж на несколько по идентификатору.
	 */
	// @ApiParam({
	// 	name: 'id',
	// 	type: Number,
	// 	description: 'Уникальный идентификатор планового платежа',
	// 	required: true,
	// 	example: 1,
	// })
	// @Post(':id/split')
	// async splitPaymentStage(
	// 	@Param('id', ParseIntPipe) id: number,
	// 	@Body() parts: SplitPaymentStageDto,
	// ) {
	// 	return this.prismaService
	// 		.$transaction(async (tx) => {
	// 			const paymentStage = await tx.paymentStage.update({
	// 				where: { id },
	// 				data: {
	// 					amount: parts[0],
	// 				},
	// 				include: {
	// 					...paymentStageInclude,
	// 					attachments: {
	// 						select: {
	// 							title: true,
	// 							objectId: true,
	// 							order: true,
	// 						},
	// 					},
	// 				},
	// 			});

	// 			const createdPaymentStages = await Promise.all(
	// 				parts.slice(1).map((amount) =>
	// 					tx.paymentStage.create({
	// 						data: {
	// 							amount,
	// 							type: PaymentStage.type,
	// 							date: PaymentStage.date,
	// 							title: PaymentStage.title,
	// 							description: PaymentStage.description,
	// 							accountId: PaymentStage.accountId,
	// 							counterpartyId: PaymentStage.counterpartyId,
	// 							articleId: PaymentStage.articleId,
	// 							architecturalProjectId: PaymentStage.architecturalProjectId,
	// 							projectAgreementId: PaymentStage.projectAgreementId,
	// 							architecturalProjectContractId:
	// 								PaymentStage.architecturalProjectContractId,
	// 							supplyOrderId: PaymentStage.supplyOrderId,
	// 							workActId: PaymentStage.workActId,
	// 							projectContractId: PaymentStage.projectContractId,
	// 							projectId: PaymentStage.projectId,
	// 							attachments: createMany(
	// 								PaymentStage.attachments?.map((attachment) => ({
	// 									title: attachment.title,
	// 									objectId: attachment.objectId,
	// 									order: attachment.order,
	// 									entity: AttachmentableEntity.paymentStage,
	// 								})),
	// 							),
	// 						},
	// 						include: paymentStageInclude,
	// 					}),
	// 				),
	// 			);
	// 			return [paymentStage, ...createdPaymentStages];
	// 		})
	// 		.then((paymentStages) => paymentStages.map(mapPaymentStage));
	// }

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
	async updatePaymentStage(
		@Param('id', ParseIntPipe) id: number,
		@Body() { projectStages, ...restData }: UpdatePaymentStageDto,
	): Promise<PaymentStageEntity> {
		return this.prismaService.$transaction(async (prisma) => {
			const updatedStage = await prisma.paymentStage.update({
				where: { id },
				data: restData,
				include: paymentStageInclude,
			});

			if (projectStages) {
				await prisma.paymentToProjectStage.deleteMany({
					where: { paymentStageId: id },
				});

				for (const stage of projectStages) {
					await prisma.paymentToProjectStage.create({
						data: {
							paymentStageId: id,
							projectStageId: stage.projectStageId,
							percent: stage.percent,
						},
					});
				}
			}

			return mapPaymentStage(updatedStage);
		});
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
	async deletePaymentStage(
		@Param('id', ParseIntPipe) id: number,
	): Promise<PaymentStageEntity> {
		return this.prismaService.paymentStage
			.delete({ where: { id }, include: paymentStageInclude })
			.then(mapPaymentStage);
	}
}
