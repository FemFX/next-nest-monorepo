import { patchNestjsSwagger } from '@anatine/zod-nestjs';
import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import {
	ArchitecturalProjectStatus,
	AttachmentableEntity,
	AuditableEntity,
	CommentableEntity,
	ConfigurationKey,
	ContactType,
	CounterpartyCategory,
	CounterpartyType,
	DocumentTemplateScope,
	FinancialAccountType,
	Gender,
	MaritalStatus,
	OAuthProvider,
	PlanPaymentType,
	PlatformType,
	Priority,
	ProjectAgreementOnSpecificationLineAction,
	ProjectIssueType,
	ProjectStatus,
	ResourceType,
	Role,
	ServiceType,
	SocialNetwork,
	SupplyOrderStatus,
	SupplyRequestStatus,
	SystemFolderType,
	TaskMemberRole,
	TaskStatus,
	TaskableEntity,
	TransactionCategory,
	TransactionKind,
	TransactionType,
	WorkActStatus,
} from '@prisma/client';
import { ProjectWorkStatus } from '@prisma/client';
import { apiReference } from '@scalar/nestjs-api-reference';
import { enumMappers, menuData } from './app.swagger-config';
import { sessionCookieName } from './modules/v1/auth/auth/lib/constants';
import { PathOAuthProvider } from './modules/v1/auth/oauth/pipes/oauth-provider.pipe';
import { SessionUserEntitySchema } from './modules/v1/auth/sessions/entities/session-user.entity';
import {
	AuditTrailEntity,
	AuditTrailEvent,
	AuditTrailEventType,
} from './modules/v1/polymorphic/audit-trails/models';
import {
	MediableEntity,
	PathMediableEntity,
} from './modules/v1/projects/project-media-files/project-mediable.entity';
import { GetTasksView } from './modules/v1/tasks/tasks/get-tasks-query.dto';
import { CreateTaskRelationDto } from './modules/v1/tasks/tasks/models';
import {
	CashFlowReportItem,
	PnLReportItem,
} from './modules/v2/(finances)/dashboard';
import { ResourceOptionEntity } from './modules/v2/(resources)/resources/resources.models';
import { FileVersionEntity } from './modules/v2/(storage)/files/file-versions.models';
import { RecursiveFolderEntity } from './modules/v2/(storage)/folders/folders.models';
import {
	StorageItemEntity,
	StorageItemType,
} from './modules/v2/(storage)/storage/storage.models';
import { WorkOptionEntity } from './modules/v2/(works)/works/works.models';
import { RecursiveCommentEntity } from './modules/v2/comments/comments.models';
import { ConfigService } from './providers/config/config.service';

export function setupSwagger(
	app: INestApplication,
	configService: ConfigService,
): void {
	if (!configService.documentationEnabled) {
		return;
	}

	const config = new DocumentBuilder()
		.setTitle('API')
		.setDescription('The API description');

	if (configService.app.api.version) {
		config.setVersion(configService.app.api.version);
	}

	config.addCookieAuth(sessionCookieName);

	const schema = config.build();

	patchNestjsSwagger(undefined, '3.0');

	const document = SwaggerModule.createDocument(app, schema, {
		operationIdFactory: (controllerKey: string, methodKey: string) => methodKey,
	});

	// biome-ignore lint: reason
	function replaceDateTypes(schema: any) {
		if (!schema || typeof schema !== 'object') return;

		for (const key of Object.keys(schema)) {
			if (typeof schema[key] === 'object') {
				replaceDateTypes(schema[key]);
			}
			if (key === 'type' && schema[key] === 'Date') {
				schema[key] = 'string';
				schema.format = 'date-time';
			}
		}
	}
	replaceDateTypes(document);

	document.tags = [
		...menuData
			.flatMap((e) => e.tags)
			.map((e) => ({
				name: e.key,
				'x-displayName': e.name,
			})),
	];

	// @ts-expect-error
	document['x-tagGroups'] = [
		...menuData.map((e) => ({
			name: e.name,
			tags: e.tags.map((t) => t.key),
		})),
		{
			name: 'Модели',
			tags: [],
		},
	];

	if (!document.components) {
		document.components = {
			schemas: {},
		};
	}

	if (!document.components.schemas) {
		document.components.schemas = {};
	}

	if (document.components) {
		for (const [enumName, mapper] of Object.entries(enumMappers)) {
			const schema = document.components.schemas[enumName];
			if (schema) {
				// @ts-expect-error
				schema['x-names'] =
					// @ts-expect-error
					schema.enum?.map((e) => mapper[e]) ?? [];
			}
		}
		document.components.schemas = {
			...document.components.schemas,
			Role: {
				type: 'string',
				description: 'Роль пользователя в системе',
				enum: Object.values(Role),
			},
			PlatformType: {
				type: 'string',
				enum: Object.values(PlatformType),
			},
			OAuthProvider: {
				type: 'string',
				enum: Object.values(OAuthProvider),
			},
			SystemFolderType: {
				type: 'string',
				enum: Object.values(SystemFolderType),
			},
			AttachmentableEntity: {
				type: 'string',
				enum: Object.values(AttachmentableEntity),
			},
			CommentableEntity: {
				type: 'string',
				enum: Object.values(CommentableEntity),
			},
			Priority: {
				type: 'string',
				enum: Object.values(Priority),
			},
			PlanPaymentType: {
				type: 'string',
				enum: Object.values(PlanPaymentType),
			},
			ProjectWorkStatus: {
				type: 'string',
				enum: Object.values(ProjectWorkStatus),
			},
			FinancialAccountType: {
				type: 'string',
				enum: Object.values(FinancialAccountType),
			},
			TransactionCategory: {
				type: 'string',
				enum: Object.values(TransactionCategory),
			},
			ArchitecturalProjectStatus: {
				type: 'string',
				enum: Object.values(ArchitecturalProjectStatus),
			},
			ProjectStatus: {
				type: 'string',
				enum: Object.values(ProjectStatus),
			},
			SupplyOrderStatus: {
				type: 'string',
				enum: Object.values(SupplyOrderStatus),
			},
			TransactionKind: {
				type: 'string',
				enum: Object.values(TransactionKind),
			},
			TransactionType: {
				type: 'string',
				enum: Object.values(TransactionType),
			},
			TaskableEntity: {
				type: 'string',
				enum: Object.values(TaskableEntity),
			},
			TaskStatus: {
				type: 'string',
				enum: Object.values(TaskStatus),
			},
			TaskMemberRole: {
				type: 'string',
				enum: Object.values(TaskMemberRole),
			},
			Gender: {
				type: 'string',
				enum: Object.values(Gender),
			},
			MaritalStatus: {
				type: 'string',
				enum: Object.values(MaritalStatus),
			},
			ContactType: {
				type: 'string',
				enum: Object.values(ContactType),
			},
			SocialNetwork: {
				type: 'string',
				enum: Object.values(SocialNetwork),
			},
			ResourceType: {
				type: 'string',
				enum: Object.values(ResourceType),
			},
			CounterpartyType: {
				type: 'string',
				enum: Object.values(CounterpartyType),
			},
			CounterpartyCategory: {
				type: 'string',
				enum: Object.values(CounterpartyCategory),
			},
			PathMediableEntity: {
				type: 'string',
				enum: Object.values(PathMediableEntity),
			},
			MediableEntity: {
				type: 'string',
				enum: Object.values(MediableEntity),
			},
			StorageItemType: {
				type: 'string',
				enum: Object.values(StorageItemType),
			},
			PathOAuthProvider: {
				type: 'string',
				enum: Object.values(PathOAuthProvider),
			},
			GetTasksView: {
				type: 'string',
				enum: Object.values(GetTasksView),
			},
			AuditableEntity: {
				type: 'string',
				enum: Object.values(AuditableEntity),
			},
			ConfigurationKey: {
				type: 'string',
				enum: Object.values(ConfigurationKey),
			},
			AuditTrailEventType: {
				type: 'string',
				enum: Object.values(AuditTrailEventType),
			},
			DocumentTemplateScope: {
				type: 'string',
				enum: Object.values(DocumentTemplateScope),
			},
			ProjectAgreementOnSpecificationLineAction: {
				type: 'string',
				enum: Object.values(ProjectAgreementOnSpecificationLineAction),
			},
			ProjectIssueType: {
				type: 'string',
				enum: Object.values(ProjectIssueType),
			},
			WorkActStatus: {
				type: 'string',
				enum: Object.values(WorkActStatus),
			},
			SupplyRequestStatus: {
				type: 'string',
				enum: Object.values(SupplyRequestStatus),
			},
			ServiceType: {
				type: 'string',
				enum: Object.values(ServiceType),
			},
			RecursiveFolderEntity: RecursiveFolderEntity,
			RecursiveCommentEntity: RecursiveCommentEntity,
			CashFlowReportItem: CashFlowReportItem,
			PnLReportItem: PnLReportItem,
			// @ts-ignore TODO
			AuditTrailEntity: AuditTrailEntity,
			// @ts-ignore TODO
			AuditTrailEvent: AuditTrailEvent,
			// @ts-ignore TODO
			SessionUserEntity: SessionUserEntitySchema,
			// @ts-ignore TODO
			ResourceOptionEntity,
			// @ts-ignore TODO
			StorageItemEntity,
			// @ts-ignore TODO
			WorkOptionEntity,
			// @ts-ignore TODO
			FileVersionEntity,
			// @ts-ignore TODO
			CreateTaskRelationDto,
			// FileEntity: {
			//   type: 'object',
			//   properties: {
			//     id: {
			//       type: 'integer',
			//       description: 'Идентификатор файла',
			//     },
			//     name: {
			//       type: 'string',
			//       description: 'Имя файла',
			//     },
			//     size: {
			//       type: 'integer',
			//       description: 'Размер файла',
			//     },
			//   },
			// },
			// BaseFolderEntity: {
			//   type: 'object',
			//   properties: {
			//     id: {
			//       type: 'integer',
			//       description: 'Идентификатор папки',
			//     },
			//     name: {
			//       type: 'string',
			//       description: 'Имя папки',
			//     },
			//   },
			// },
		};
	}

	SwaggerModule.setup('api/swagger', app, document, {
		swaggerOptions: {
			persistAuthorization: true,
		},
	});

	app.use(
		'/api/docs',
		apiReference({
			theme: 'purple',
			metaData: {
				title: 'ManageEasy API',
			},
			spec: {
				content: document,
			},
			defaultHttpClient: {
				targetKey: 'node',
				clientKey: 'axios',
			},
		}),
	);

	console.info(
		`Documentation: http://localhost:${configService.app.api.port}/api/docs`,
	);
	console.info(
		`Swagger: http://localhost:${configService.app.api.port}/api/swagger`,
	);
}
