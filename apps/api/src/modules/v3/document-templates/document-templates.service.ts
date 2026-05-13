import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { DocumentTemplateScope } from '@prisma/client';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import JSZip from 'jszip';
import type { EnhancedPrismaClient } from '../../../providers/prisma/prisma';
import { S3Service } from '../../../providers/s3/s3.service';
import { fileInclude, mapFile } from '../../v2/(storage)/files/files.models';
import { DocumentFields } from './interfaces/fields.interface';
import { additionalAgreementFieldsMapper } from './mappers/additional-agreement.mapper';
import { architecturalProjectFieldsMapper } from './mappers/architectural-project.mapper';
import { constructionProjectFieldsMapper } from './mappers/construction-project.mapper';
import { contractFieldsMapper } from './mappers/contract.mapper';
import { counterpartyFieldsMapper } from './mappers/counterparty.mapper';
import { legalEntityFieldsMapper } from './mappers/legal-entity.mapper';
import { technicalAssignmentFieldsMapper } from './mappers/technical-assignment.mapper';
import { generateDocx } from './utils/generate-docx';

@Injectable()
export class DocumentTemplatesService {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
		private readonly s3Service: S3Service,
	) {}

	async generateProjectContractTemplate(projectId: number) {
		const project = await this.prismaService.project.findUniqueOrThrow({
			where: { id: projectId },
			select: {
				companyId: true,
				clientId: true,
				title: true,
				documentsFolderId: true,
				contractTemplate: {
					select: {
						id: true,
					},
				},
			},
		});
		const zipId = await this.generateTemplate(DocumentTemplateScope.Contract, {
			projectId: projectId,
			projectContractId: projectId,
			legalEntityId: project.companyId ?? undefined,
			counterpartyId: project.clientId ?? undefined,
			technicalAssignmentId: projectId,
		});

		if (!project.contractTemplate) {
			return this.prismaService.file
				.create({
					data: {
						contractTemplateId: projectId,
						objectId: zipId,
						title: `Договор подряда "${project.title}"`,
						folderId: project.documentsFolderId,
					},
					include: fileInclude,
				})
				.then(mapFile);
		}
		return this.prismaService.file.createVersion(project.contractTemplate.id, {
			objectId: zipId,
			title: `Договор подряда "${project.title}"`,
		});
	}

	async generateArchitecturalProjectContractTemplate(projectId: number) {
		const project =
			await this.prismaService.architecturalProject.findUniqueOrThrow({
				where: { id: projectId },
				select: {
					title: true,
					// companyId: true, TODO
					clientId: true,
					folderId: true,
					contractTemplate: {
						select: {
							id: true,
						},
					},
				},
			});
		const zipId = await this.generateTemplate(
			DocumentTemplateScope.ArchitecturalDesign,
			{
				architecturalProjectId: projectId,
				architecturalProjectContractId: projectId,
				// legalEntityId: project.companyId ?? undefined, TODO
				counterpartyId: project.clientId ?? undefined,
			},
		);

		if (!project.contractTemplate) {
			return this.prismaService.file
				.create({
					data: {
						architecturalContractTemplateId: projectId,
						objectId: zipId,
						title: `Договор на оказание услуг проектирования "${project.title}"`,
						folderId: project.folderId,
					},
					include: fileInclude,
				})
				.then(mapFile);
		}
		return this.prismaService.file.createVersion(project.contractTemplate.id, {
			objectId: zipId,
			title: `Договор на оказание услуг проектирования "${project.title}"`,
		});
	}

	async generateProjectAdditionalAgreementTemplate(agreementId: number) {
		const additionalAgreement =
			await this.prismaService.projectAgreement.findUniqueOrThrow({
				where: { id: agreementId },
				select: {
					number: true,
					projectId: true,
					template: {
						select: {
							id: true,
						},
					},
					project: {
						select: {
							documentsFolderId: true,
							companyId: true,
							clientId: true,
						},
					},
				},
			});
		const zipId = await this.generateTemplate(
			DocumentTemplateScope.AdditionalAgreement,
			{
				projectId: additionalAgreement.projectId,
				projectContractId: additionalAgreement.projectId,
				legalEntityId: additionalAgreement.project.companyId ?? undefined,
				counterpartyId: additionalAgreement.project.clientId ?? undefined,
				technicalAssignmentId: additionalAgreement.projectId,
				additionalAgreementId: agreementId,
			},
		);

		if (!additionalAgreement.template?.id) {
			return this.prismaService.file
				.create({
					data: {
						agreementTemplateId: agreementId,
						objectId: zipId,
						title: `Дополнительное соглашение №${additionalAgreement.number}`,
						folderId: additionalAgreement.project.documentsFolderId,
					},
					include: fileInclude,
				})
				.then(mapFile);
		}
		return this.prismaService.file.createVersion(
			additionalAgreement.template.id,
			{
				objectId: zipId,
				title: `Дополнительное соглашение №${additionalAgreement.number}`,
			},
		);
	}

	///

	public async generateTemplate(
		scope: DocumentTemplateScope,
		options: {
			projectId?: number;
			projectContractId?: number;
			architecturalProjectId?: number;
			architecturalProjectContractId?: number;
			legalEntityId?: number;
			additionalAgreementId?: number;
			counterpartyId?: number;
			technicalAssignmentId?: number;
		},
	) {
		const [templates, fields] = await Promise.all([
			this.prismaService.configurationDocumentTemplate.findMany({
				where: { isArchived: false, scope },
				select: {
					title: true,
					file: {
						select: {
							objectId: true,
						},
					},
				},
			}),
			this.getFields(options),
		]);

		const zip = new JSZip();

		await Promise.all(
			templates.map(async (template) => {
				const s3Object = await this.s3Service.getFile(template.file.objectId);
				if (!s3Object.Body) {
					throw new NotFoundException('File not found in S3');
				}

				const templateBuffer = await s3Object.Body.transformToByteArray();

				const docx = await generateDocx(new Uint8Array(templateBuffer), fields);

				zip.file(`${template.title}.docx`, Buffer.from(docx));
			}),
		);

		for (const filename of Object.keys(zip.files)) {
			zip.files[filename].date = new Date(0);
		}
		const zipBuffer = await zip.generateAsync({ type: 'nodebuffer' });

		const zipFile = await this.s3Service.uploadStorageObject({
			mimetype: 'application/zip',
			buffer: zipBuffer,
			originalname: 'Документы.zip',
			size: zipBuffer.length,
		});

		return zipFile.id;
	}

	public async getFields({
		projectId,
		projectContractId,
		architecturalProjectId,
		architecturalProjectContractId,
		legalEntityId,
		additionalAgreementId,
		counterpartyId,
		technicalAssignmentId,
	}: {
		projectId?: number;
		projectContractId?: number;
		architecturalProjectId?: number;
		architecturalProjectContractId?: number;
		legalEntityId?: number;
		additionalAgreementId?: number;
		counterpartyId?: number;
		technicalAssignmentId?: number;
	}): Promise<DocumentFields> {
		const [
			project,
			architecturalProject,
			legalEntity,
			projectContract,
			architecturalProjectContract,
			additionalAgreement,
			counterparty,
			technicalAssignment,
		] = await Promise.all([
			projectId
				? this.prismaService.project.findUnique({
						where: { id: projectId },
						include: {
							labels: {
								include: {
									label: true,
								},
							},
						},
					})
				: null,
			architecturalProjectId
				? this.prismaService.architecturalProject.findUnique({
						where: { id: architecturalProjectId },
						include: {
							labels: {
								include: {
									label: true,
								},
							},
						},
					})
				: null,
			legalEntityId
				? this.prismaService.companyLegalEntity.findUnique({
						where: { id: legalEntityId },
					})
				: null,
			// projectContract
			projectContractId
				? this.prismaService.project
						.findUnique({
							where: { id: projectContractId },
							select: {
								contractNumber: true,
								contractSignedDate: true,
								contractAmount: true,
								contractDuration: true,
							},
						})
						.then((e) =>
							e
								? {
										number: e.contractNumber,
										date: e.contractSignedDate,
										amount: e.contractAmount,
										duration: e.contractDuration,
									}
								: null,
						)
				: null,
			// architecturalProjectContract
			architecturalProjectContractId
				? this.prismaService.architecturalProject
						.findUnique({
							where: { id: architecturalProjectContractId },
							select: {
								contractNumber: true,
								contractSignedDate: true,
								contractAmount: true,
								contractDuration: true,
							},
						})
						.then((e) =>
							e
								? {
										number: e.contractNumber,
										date: e.contractSignedDate,
										amount: e.contractAmount,
										duration: e.contractDuration,
									}
								: null,
						)
				: null,
			// additionalAgreement
			additionalAgreementId
				? this.prismaService.projectAgreement.findUnique({
						where: { id: additionalAgreementId },
					})
				: null,
			counterpartyId
				? this.prismaService.counterparty.findUnique({
						where: { id: counterpartyId },
					})
				: null,
			// technicalAssignment
			technicalAssignmentId
				? this.prismaService.projectSpecificationLine.findMany({
						where: { projectId: technicalAssignmentId },
						orderBy: {
							order: 'asc',
						},
					})
				: null,
		]);

		return {
			ДоговорПодряда: contractFieldsMapper(projectContract),
			ДоговорПроектирование: contractFieldsMapper(architecturalProjectContract),
			ТехническоеЗадание: technicalAssignmentFieldsMapper(technicalAssignment),
			ДополнительноеСоглашение:
				additionalAgreementFieldsMapper(additionalAgreement),
			СтроительныйПроект: constructionProjectFieldsMapper(project),
			АрхитектурныйПроект:
				architecturalProjectFieldsMapper(architecturalProject),
			Компания: legalEntityFieldsMapper(legalEntity),
			Контрагент: counterpartyFieldsMapper(counterparty),
			Правда: true,
			Ложь: false,
		};
	}
}
