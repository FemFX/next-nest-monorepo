import { Controller, Inject, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import {
	ProjectStatus,
	ProjectWorkStatus,
	SystemFolderType,
	TransactionType,
} from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { connect } from 'src/libs/prisma';
import { recursiveRemoveNull } from 'src/libs/recursive-remove-null';
import { OptionsItemDto, idParam, idType, t } from 'src/libs/typebox';
import {
	FileEntity,
	fileInclude,
} from 'src/modules/v2/(storage)/files/files.models';
import { TelegramNotificationsService } from 'src/modules/v4/telegram-notifications/telegram-notifications.service';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	ProcessProjectLabelRelationsDto,
	ProjectLabelEntity,
	mapProjectLabel,
} from '../../../v2/(projects)/project-labels/project-labels.models';
import { DocumentTemplatesService } from '../../../v3/document-templates/document-templates.service';
import { AuthUser } from '../../auth/auth/decorators/user.decorator';
import type { SessionUserEntity } from '../../auth/sessions/entities/session-user.entity';
import { AuditableProject } from '../../polymorphic/audit-trails/mappers/auditable-project';
import {
	AuditTrailEntity,
	AuditTrailEventType,
} from '../../polymorphic/audit-trails/models';
import { projectReportInclude } from '../project-reports/models';
import { CreateProjectDto } from './dto/create-project.dto';
import { ReorderProjectDto } from './dto/reorder-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { ProjectClientsInfoEntity } from './entities/project-clients-info.entity';
import {
	ProjectInProgressCriteriaEntity,
	mapProjectInProgressCriteria,
	projectInProgressCriteriaSelect,
} from './entities/project-in-progress-criteria.entity';
import {
	ProjectEntity,
	mapProject,
	projectInclude,
} from './entities/project.entity';

@ApiTags('projects')
@Controller('projects')
export class ProjectsController {
	constructor(
		private readonly documentsService: DocumentTemplatesService,
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
		private readonly notificationService: TelegramNotificationsService,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/options',
		summary: 'Опции',
		validate: { response: { schema: Type.Array(OptionsItemDto) } },
	})
	async getProjectOptions() {
		return this.prismaService.project.findOptions();
	}

	@HttpEndpoint({
		method: 'GET',
		path: '',
		summary: 'Список',
		validate: {
			response: { schema: Type.Array(ProjectEntity) },
			request: [
				{
					name: 'status',
					type: 'query',
					schema: Type.Optional(t.Reference<ProjectStatus>('ProjectStatus')),
				},
				{ name: 'taskId', type: 'query', schema: Type.Optional(idType()) },
				{ name: 'userId', type: 'query', schema: Type.Optional(idType()) },
			],
		},
	})
	async getProjects(status?: ProjectStatus, taskId?: number, userId?: number) {
		return this.prismaService.project
			.findMany({
				where: {
					status,
					tasks: taskId ? { none: { taskId } } : undefined,
					...(userId ? { members: { some: { userId } } } : {}),
				},
				include: projectInclude,
			})
			.then((projects) => projects.map(mapProject));
	}

	@HttpEndpoint({
		method: 'GET',
		path: ':id',
		summary: 'Найти',
		validate: {
			response: { name: 'ProjectEntity', schema: ProjectEntity },
			request: [idParam()],
		},
	})
	async getProject(id: number) {
		return this.prismaService.project
			.findUniqueOrThrow({ where: { id }, include: projectInclude })
			.then(mapProject);
	}

	@HttpEndpoint({
		method: 'GET',
		path: ':id/title',
		summary: 'Получить название',
		validate: {
			response: { schema: Type.Object({ title: Type.String() }) },
			request: [idParam()],
		},
	})
	async getProjectTitle(id: number) {
		return this.prismaService.project
			.findUniqueOrThrow({ where: { id }, select: { title: true } })
			.then((project) => ({ title: project.title }));
	}

	@HttpEndpoint({
		method: 'GET',
		path: ':id/additional-events',
		summary: 'Дополнительные события',
		validate: {
			response: { schema: Type.Array(AuditTrailEntity) },
			request: [idParam()],
		},
	})
	async getProjectAdditionalEvents(id: number) {
		const [
			tasks,
			members,
			reports,
			orders,
			scans,
			createdAgreements,
			agreements,
			projectArchitecturalDocumentations,
			projectMediaFiles,
			projectContacts,
			startedWorks,
			completedWorks,
			startedStages,
			completedStages,
			stages,
			projectContractSignedDate,
		] = await Promise.all([
			this.prismaService.task.findMany({
				select: {
					id: true,
					title: true,
					createdAt: true,
					members: { include: { user: true } },
				},
				where: { entities: { some: { projectId: id } } },
			}),
			this.prismaService.projectMember.findMany({
				where: { projectId: id },
				select: { assignedAt: true, user: true },
			}),
			this.prismaService.projectReport.findMany({
				where: {
					OR: [
						{ projectId: id },
						{ projectStage: { projectId: id } },
						{ projectWork: { stage: { projectId: id } } },
					],
				},
				include: projectReportInclude,
			}),
			this.prismaService.supplyOrder.findMany({
				where: { projectId: id },
				select: { createdAt: true, id: true },
			}),
			this.prismaService.file.findMany({
				where: { contractScanId: id },
				select: { title: true, id: true, createdAt: true, object: true },
			}),
			this.prismaService.projectAgreement.findMany({
				where: { projectId: id, signedDate: null },
				select: { title: true, id: true, createdAt: true, projectId: true },
			}),
			this.prismaService.projectAgreement.findMany({
				where: { projectId: id, signedDate: { not: null } },
				select: {
					title: true,
					id: true,
					createdAt: true,
					signedDate: true,
					projectId: true,
				},
			}),
			this.prismaService.file
				.findMany({
					where: { projectArchitecturalDocumentation: { projectId: id } },
					select: {
						id: true,
						createdAt: true,
						title: true,
						objectId: true,
						versions: {
							select: {
								id: true,
								title: true,
								createdAt: true,
								objectId: true,
							},
						},
						projectArchitecturalDocumentation: {
							select: { title: true, id: true },
						},
					},
				})
				.then((files) =>
					files.flatMap((file) => [
						{ ...file, versions: undefined },

						...file.versions.map((version) => ({
							...version,
							projectArchitecturalDocumentation:
								file.projectArchitecturalDocumentation,
						})),
					]),
				),
			this.prismaService.projectMediaFile.findMany({
				where: {
					OR: [
						{ stage: { projectId: id } },
						{ work: { stage: { projectId: id } } },
						{ report: { projectId: id } },
					],
				},
				select: {
					id: true,
					createdAt: true,
					file: { include: fileInclude },
				},
			}),
			this.prismaService.projectContact.findMany({
				where: { projectId: id },
				select: { assignedAt: true, contact: true },
			}),
			this.prismaService.projectWork.findMany({
				where: {
					stage: { projectId: id },
					status: ProjectWorkStatus.InProgress,
				},
				select: {
					id: true,
					createdAt: true,
					work: { select: { title: true } },
					factStartedAt: true,
				},
			}),
			this.prismaService.projectWork.findMany({
				where: {
					stage: { projectId: id },
					status: ProjectWorkStatus.Completed,
				},
				select: {
					id: true,
					createdAt: true,
					work: { select: { title: true } },
					factCompletedAt: true,
				},
			}),
			this.prismaService.projectStage.findMany({
				where: { projectId: id, works: { some: { status: 'InProgress' } } },
				select: {
					id: true,
					createdAt: true,
					stage: { select: { title: true } },
					works: true,
				},
			}),
			this.prismaService.projectStage.findMany({
				where: { projectId: id, works: { every: { status: 'Completed' } } },
				select: {
					id: true,
					createdAt: true,
					stage: { select: { title: true } },
					works: true,
				},
			}),
			this.prismaService.planPayment.findMany({
				where: { projectId: id, date: { lt: new Date() } },
				include: { cashFlows: { include: { transaction: true } } },
			}),
			this.prismaService.project.findUnique({
				where: { id },
				select: { contractSignedDate: true },
			}),
		]);

		const paidStages = stages.filter((stage) => {
			const totalTransactionsAmount = stage.cashFlows.reduce(
				(sum, cashFlow) => sum + cashFlow.transaction.amount.toNumber(),
				0,
			);
			return totalTransactionsAmount === stage.amount.toNumber();
		});

		const createEvent = (
			action: string,
			createdAt: Date,
			id: number,
			field: string,
			path: string[],
			// biome-ignore lint/suspicious/noExplicitAny: <explanation>
			newValue: any,
		) => ({
			action,
			createdAt,
			id,
			changes: [
				{ eventType: AuditTrailEventType.Created, field, path, newValue },
			],
		});

		return [
			...tasks.map((task) =>
				createEvent(
					'Добавлена задача',
					task.createdAt,
					task.id,
					'task',
					['task'],
					task,
				),
			),
			...members.map((member) =>
				createEvent(
					'Добавлен участник',
					member.assignedAt,
					member.user.id,
					'member',
					['member'],
					member,
				),
			),
			...reports.map((report) =>
				createEvent(
					'Добавлен отчет',
					report.createdAt,
					report.id,
					'report',
					['report'],
					report,
				),
			),
			...orders.map((order) =>
				createEvent(
					'Добавлен заказ',
					order.createdAt,
					order.id,
					'order',
					['order'],
					order,
				),
			),
			...scans.map((scan) =>
				createEvent(
					'Добавлен скан договора',
					scan.createdAt,
					scan.id,
					'scan',
					['scan'],
					scan,
				),
			),
			...createdAgreements.map((agreement) =>
				createEvent(
					'Добавлено доп. соглашение',
					agreement.createdAt,
					agreement.id,
					'agreement',
					['agreement.created'],
					agreement,
				),
			),
			...agreements.map((agreement) =>
				createEvent(
					`Подписано доп. соглашение ${agreement.title}`,
					agreement.signedDate as Date,
					agreement.id,
					'agreementSignedDate',
					['agreement.signed'],
					agreement,
				),
			),
			...projectArchitecturalDocumentations.map((doc) =>
				createEvent(
					'Добавлена проектная документация',
					doc.createdAt,
					doc.id,
					'projectArchitecturalDocumentation',
					['projectArchitecturalDocumentation'],
					doc,
				),
			),
			...projectMediaFiles.map((file) =>
				createEvent(
					'Добавлены медиафайлы',
					file.createdAt,
					file.id,
					'projectMediaFile',
					['projectMediaFile'],
					file,
				),
			),
			...projectContacts.map((contact) =>
				createEvent(
					'Добавлен контакт',
					contact.assignedAt,
					contact.contact.id,
					'projectContact',
					['projectContact'],
					`${contact.contact.surname ?? ''} ${contact.contact.name ?? ''} ${contact.contact.patronymic ?? ''}`,
				),
			),
			...startedWorks.map((work) =>
				createEvent(
					'Начата работа',
					work.factStartedAt as Date,
					work.id,
					'startedWork',
					['startedWork'],
					{
						id: work.id,
						title: work.work.title,
						projectId: id,
					},
				),
			),
			...completedWorks.map((work) =>
				createEvent(
					'Завершена работа',
					work.factCompletedAt as Date,
					work.id,
					'completedWork',
					['completedWork'],
					{
						id: work.id,
						title: work.work.title,
						projectId: id,
					},
				),
			),
			...startedStages
				.filter((stage) => stage.works.length > 0)
				.map((stage) =>
					createEvent(
						'Начат этап',
						new Date(
							Math.min(
								...stage.works
									.map((e) => e.factStartedAt?.getTime())
									.filter((e) => e !== undefined),
							),
						),
						stage.id,
						'startedStage',
						['startedStage'],
						{
							id: stage.id,
							title: stage.stage.title,
						},
					),
				),
			...completedStages
				.filter((stage) => stage.works.length > 0)
				.map((stage) =>
					createEvent(
						'Завершен этап',
						new Date(
							Math.min(
								...stage.works
									.map((e) => e.factCompletedAt?.getTime())
									.filter((e) => e !== undefined),
							),
						),
						stage.id,
						'completedStage',
						['completedStage'],
						{
							id: stage.id,
							title: stage.stage.title,
						},
					),
				),
			...paidStages.map((stage) =>
				createEvent(
					`Оплачен этап ${stage.title}`,
					stage.createdAt,
					stage.id,
					'paidStage',
					['paidStage'],
					stage.date,
				),
			),

			...(projectContractSignedDate?.contractSignedDate
				? [
						createEvent(
							'Дата подписания контракта',
							projectContractSignedDate.contractSignedDate,
							id,
							'contractSignedDate',
							['contractSignedDate'],
							projectContractSignedDate.contractSignedDate,
						),
					]
				: []),
		];
	}

	@HttpEndpoint({
		method: 'GET',
		path: ':id/folderId',
		summary: 'Id папки',
		validate: {
			response: Type.Object({ folderId: Type.Number() }),
			request: [idParam()],
		},
	})
	async getProjectFolderId(id: number) {
		return this.prismaService.project.findUniqueOrThrow({
			where: { id },
			select: { folderId: true },
		});
	}

	// TODO
	@HttpEndpoint({
		method: 'GET',
		path: ':id/finances',
		summary: 'Финансы',
		validate: {
			response: {
				name: 'ProjectFinanceInfoEntity',
				schema: Type.Object({
					income: Type.Number(),
					outcome: Type.Number(),
					margin: Type.Number(),
				}),
			},
			request: [idParam()],
		},
	})
	async getProjectFinances(id: number) {
		return { income: 0, outcome: 0, margin: 0 };
	}
	// TODO
	// @Get(':id/finances')
	// async getProjectFinances(@Param('id') id: number) {
	// 	const transactions = await this.prismaService.$transaction(
	// 		async (tx) => {
	// 			const [
	// 				// 1. Оплаты по этапам
	// 				planPaymentsByProjectStages,
	// 				// 2. Оплаты по доп соглашениям
	// 				planPaymentsByProjectAgreements,
	// 				// 3. Оплаты по заказам
	// 				planPaymentsByProjectOrders,
	// 			] = await Promise.all([
	// 				tx.planPayment
	// 					.findMany({
	// 						where: {
	// 							projectId: id,
	// 						},
	// 						select: {
	// 							cashFlows: {
	// 								select: {
	// 									amount: true,
	// 									transaction: {
	// 										select: { type: true },
	// 									},
	// 								},
	// 							},
	// 						},
	// 					})
	// 					.then((resourceRequests) =>
	// 						resourceRequests.flatMap((e) => e.cashFlows),
	// 					),
	// 				tx.planPayment
	// 					.findMany({
	// 						where: {
	// 							projectAgreement: {
	// 								projectId: id,
	// 							},
	// 						},
	// 						select: {
	// 							cashFlows: {
	// 								select: {
	// 									amount: true,
	// 									transaction: {
	// 										select: { type: true },
	// 									},
	// 								},
	// 							},
	// 						},
	// 					})
	// 					.then((resourceRequests) =>
	// 						resourceRequests.flatMap((e) => e.cashFlows),
	// 					),
	// 				tx.resourceRequest
	// 					.findMany({
	// 						where: {
	// 							orderId: { not: null },
	// 							resource: { work: { stage: { projectId: id } } },
	// 						},
	// 						select: {
	// 							order: {
	// 								select: {
	// 									planPayments: {
	// 										select: {
	// 											cashFlows: {
	// 												select: {
	// 													amount: true,
	// 													transaction: {
	// 														select: { type: true },
	// 													},
	// 												},
	// 											},
	// 										},
	// 									},
	// 								},
	// 							},
	// 						},
	// 					})
	// 					.then((resourceRequests) =>
	// 						resourceRequests.flatMap(
	// 							// biome-ignore lint: reason
	// 							(resourceRequest) => resourceRequest.order!.planPayments,
	// 						),
	// 					)
	// 					.then((resourceRequests) =>
	// 						resourceRequests.flatMap((e) => e.cashFlows),
	// 					),
	// 			]);
	//
	// 			return [
	// 				...planPaymentsByProjectStages,
	// 				...planPaymentsByProjectAgreements,
	// 				...planPaymentsByProjectOrders,
	// 			].map((planPayment) => ({
	// 				type: planPayment.transaction.type,
	// 				amount: planPayment.amount,
	// 			}));
	// 		},
	// 	);
	//
	// 	let income = new Decimal(0);
	// 	let outcome = new Decimal(0);
	// 	let margin = new Decimal(0);
	//
	// 	for (const transaction of transactions) {
	// 		if (transaction.type === 'Income') {
	// 			income = income.add(transaction.amount);
	// 			margin = margin.add(transaction.amount);
	// 		}
	// 		if (transaction.type === 'Outcome') {
	// 			outcome = outcome.add(transaction.amount);
	// 			margin = margin.sub(transaction.amount);
	// 		}
	// 	}
	//
	// 	return new ProjectFinanceInfoEntity({
	// 		income,
	// 		outcome,
	// 		margin,
	// 	});
	// }

	@HttpEndpoint({
		method: 'GET',
		path: 'finances/top-by-income',
		summary: 'Топ проектов по расходам',
		validate: {
			response: {
				schema: Type.Array(ProjectClientsInfoEntity),
			},
		},
	})
	async getTopProjectByIncome() {
		return this.prismaService.project.findTopProjectsByTransactionType(
			TransactionType.Income,
		);
	}

	@HttpEndpoint({
		method: 'GET',
		path: 'finances/top-by-outcome',
		summary: 'Топ проектов по расходам',
		validate: {
			response: {
				schema: Type.Array(ProjectClientsInfoEntity),
			},
		},
	})
	async getTopProjectByOutcome() {
		return this.prismaService.project.findTopProjectsByTransactionType(
			TransactionType.Outcome,
		);
	}

	@HttpEndpoint({
		method: 'POST',
		path: ':id/synchronize-unit-price',
		summary: 'Синхронизировать цены',
		validate: { request: [idParam()] },
	})
	async synchronizeUnitPricesByProject(id: number) {
		const project = await this.prismaService.project.findUniqueOrThrow({
			where: { id },
			select: { status: true },
		});

		await this.prismaService.$transaction(async (tx) => {
			const projectWorks = await tx.projectWork.findMany({
				where: { stage: { projectId: id } },
				include: {
					resources: { include: { resource: true } },
					work: true,
				},
			});

			// biome-ignore lint/suspicious/noExplicitAny: <explanation>
			const updates: any[] = [];

			for (const projectWork of projectWorks) {
				if (project.status === 'Draft') {
					if (projectWork.planUnitPrice !== projectWork.work.unitPrice) {
						updates.push(
							tx.projectWork.update({
								where: { id: projectWork.id },
								data: {
									planUnitPrice: projectWork.work.unitPrice,
									actualUnitPrice: projectWork.work.unitPrice,
								},
							}),
						);
					}
				} else {
					if (projectWork.actualUnitPrice !== projectWork.work.unitPrice) {
						updates.push(
							tx.projectWork.update({
								where: { id: projectWork.id },
								data: { actualUnitPrice: projectWork.work.unitPrice },
							}),
						);
					}
				}

				for (const resource of projectWork.resources) {
					if (project.status === 'Draft') {
						if (resource.planUnitPrice !== resource.resource.unitPrice) {
							updates.push(
								tx.projectResource.update({
									where: { id: resource.id },
									data: {
										planUnitPrice: resource.resource.unitPrice,
										actualUnitPrice: resource.resource.unitPrice,
									},
								}),
							);
						}
					} else {
						if (resource.actualUnitPrice !== resource.resource.unitPrice) {
							updates.push(
								tx.projectResource.update({
									where: { id: resource.id },
									data: { actualUnitPrice: resource.resource.unitPrice },
								}),
							);
						}
					}
				}
			}

			await Promise.all(updates);
		});
	}

	@HttpEndpoint({
		method: 'GET',
		path: ':id/in-progress-criteria',
		summary: 'Может быть начат?',
		validate: {
			response: {
				name: 'ProjectInProgressCriteriaEntity',
				schema: ProjectInProgressCriteriaEntity,
			},
			request: [idParam()],
		},
	})
	async getProjectInProgressCriteria(@Param('id') id: number) {
		return this.prismaService.project
			.findUniqueOrThrow({
				where: { id },
				select: projectInProgressCriteriaSelect,
			})
			.then(mapProjectInProgressCriteria);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '',
		summary: 'Создать',
		validate: {
			response: { name: 'ProjectEntity', schema: ProjectEntity },
			request: [
				{ schema: CreateProjectDto, name: 'CreateProjectDto', type: 'body' },
			],
		},
	})
	async createProject(
		{ clientId, coverId, companyId, ...rest }: typeof CreateProjectDto.static,
		@AuthUser() user: SessionUserEntity,
	) {
		// return this.prismaService.$transaction(async (tx) => {
		const project = await this.prismaService.project.create({
			data: {
				...rest,
				cover:
					coverId === undefined || coverId === null
						? undefined
						: { connect: { id: coverId } },
				folder: {
					create: {
						title: '%project.title%',
						parent: { connect: { systemType: SystemFolderType.Projects } },
					},
				},
				documentsFolder: {
					create: { title: 'Документы' },
				},
				mediaFilesFolder: {
					create: { title: 'Фотографии' },
				},
				architecturalDocumentsFolder: {
					create: { title: 'Проектная документация' },
				},
				projectArchitecturalDocumentationFiles: {
					createMany: {
						data: [
							{ title: 'АР' },
							{ title: 'АС' },
							{ title: 'Смета' },
							{ title: 'Геология' },
							{ title: 'Геодезия' },
						],
					},
				},
				client: connect(clientId),
				company: connect(companyId),
				members: { create: { userId: user.id } },
			},
			include: projectInclude,
		});
		await this.prismaService.project.update({
			where: { id: project.id },
			data: {
				documentsFolder: {
					update: {
						parent: {
							connect: { id: project.folderId },
						},
					},
				},
				mediaFilesFolder: {
					update: {
						parent: {
							connect: { id: project.folderId },
						},
					},
				},
				architecturalDocumentsFolder: {
					update: {
						parent: {
							connect: { id: project.folderId },
						},
					},
				},
			},
		});
		const entity = mapProject(project);
		await this.prismaService.auditTrail.collect({
			entity: { type: 'Project', id: entity.id },
			action: 'проект создан',
			after: recursiveRemoveNull(new AuditableProject(entity)),
			before: recursiveRemoveNull(new AuditableProject()),
			performerId: user.id,
		});
		return entity;
		// });
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: ':id',
		summary: 'Обновить',
		validate: {
			response: {
				name: 'ProjectEntity',
				schema: ProjectEntity,
			},
			request: [
				idParam(),
				{
					type: 'body',
					name: 'UpdateProjectDto',
					schema: UpdateProjectDto,
				},
			],
		},
	})
	async updateProject(
		id: number,
		data: typeof UpdateProjectDto.static,
		@AuthUser() user: SessionUserEntity,
	) {
		const previousVersion = await this.prismaService.project
			.findUniqueOrThrow({ where: { id }, include: projectInclude })
			.then(mapProject);
		const statusChanged = data.status && previousVersion.status !== data.status;
		const deadlineChanged =
			data.deadline && previousVersion.deadline !== data.deadline;
		const project = await this.prismaService.project.update({
			where: { id },
			data,
			include: projectInclude,
		});
		const entity = mapProject(project);

		await this.prismaService.auditTrail.collect({
			entity: { type: 'Project', id: entity.id },
			action: 'проект обновлен',
			after: new AuditableProject(entity),
			before: new AuditableProject(previousVersion),
			performerId: user.id,
		});
		const memberUserChatIds = project.members
			.map((member) => member.user.telegramChatId)
			.filter(
				(chatId): chatId is string => chatId !== null && chatId !== undefined,
			);
		const uniqueChatIds = [...new Set(memberUserChatIds)];
		if (statusChanged) {
			if (uniqueChatIds.length > 0) {
				for (const telegramChatId of uniqueChatIds) {
					if (telegramChatId) {
						await this.notificationService.queuePushNotification(
							telegramChatId,
							`*Изменился статус проекта*\n\nПроект «${project.title}» теперь в статусе ${data.status}.`,
						);
					}
				}
			}
		}
		if (deadlineChanged) {
			if (uniqueChatIds.length > 0) {
				for (const telegramChatId of uniqueChatIds) {
					if (telegramChatId) {
						await this.notificationService.queuePushNotification(
							telegramChatId,
							`*Изменился срок проекта*\n\nНовая дата окончания проекта «${project}»: ${data.deadline}`,
						);
					}
				}
			}
		}

		return entity;
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: ':id',
		summary: 'Удалить',
		validate: {
			response: {
				name: 'ProjectEntity',
				schema: ProjectEntity,
			},
			request: [idParam()],
		},
	})
	async deleteProject(@Param('id') id: number) {
		return this.prismaService.project.deleteWithFolder(id);
	}

	@HttpEndpoint({
		method: 'POST',
		path: 'reorder',
		summary: 'Изменить порядок',
		validate: {
			response: {
				schema: Type.Array(ProjectEntity),
			},
			request: [
				{
					schema: Type.Array(ReorderProjectDto),
					type: 'body',
				},
			],
		},
	})
	async reorderProjects(data: (typeof ReorderProjectDto.static)[]) {
		return this.prismaService.project.reorder(data);
	}

	@HttpEndpoint({
		method: 'POST',
		path: ':id/documents/generate',
		summary: 'Сгенерировать документ',
		validate: {
			response: {
				name: 'FileEntity',
				schema: FileEntity,
			},
			request: [idParam()],
		},
	})
	async generateProjectContract(@Param('id') id: number) {
		return this.documentsService.generateProjectContractTemplate(id);
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/:projectId/labels',
		summary: 'Список',
		validate: {
			request: [idParam({ name: 'projectId' })],
			response: { schema: t.Array(ProjectLabelEntity) },
		},
	})
	async getLabelsOnProject(projectId: number) {
		return this.prismaService.projectLabel
			.findMany({
				where: { projects: { some: { projectId } } },
			})
			.then((projects) => projects.map(mapProjectLabel));
	}

	@HttpEndpoint({
		method: 'PUT',
		path: '/:projectId/labels',
		summary: 'Установить метки на проекте',
		validate: {
			request: [
				idParam({ name: 'projectId' }),
				{
					type: 'body',
					name: 'ProcessProjectLabelRelationsDto',
					schema: ProcessProjectLabelRelationsDto,
				},
			],
		},
	})
	async setLabelsOnProject(
		projectId: number,
		data: typeof ProcessProjectLabelRelationsDto.static,
	) {
		return this.prismaService.$transaction(async (tx) => {
			await tx.labelOnProject.deleteMany({
				where: { projectId },
			});
			await tx.labelOnProject.createMany({
				data: data.labelIDs.map((labelId) => ({ labelId, projectId })),
			});
		});
	}
	@HttpEndpoint({
		method: 'DELETE',
		path: '/:projectId/labels/:labelId',
		summary: 'Удалить метку на проекте',
		validate: {
			request: [idParam({ name: 'projectId' }), idParam({ name: 'labelId' })],
		},
	})
	async deleteLabelOnProject(projectId: number, labelId: number) {
		return this.prismaService.labelOnProject.delete({
			where: { projectId_labelId: { projectId, labelId } },
		});
	}
}
