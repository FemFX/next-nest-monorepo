import { type QueryClient, useQueryClient } from '@tanstack/react-query';

import {
	getContactQueryKey,
	getContactsOptionsQueryKey,
	getContactsQueryKey,
} from '../gen/hooks/contacts';
import { getFileQueryKey, getFilesQueryKey } from '../gen/hooks/files';
import { getFolderQueryKey, getFoldersQueryKey } from '../gen/hooks/folders';
import {
	getNotificationQueryKey,
	getNotificationsQueryKey,
} from '../gen/hooks/notifications';
import {
	getResourceQueryKey,
	getResourcesOptionsQueryKey,
	getResourcesQueryKey,
} from '../gen/hooks/resources';
import {
	getCurrentSessionQueryKey,
	getSessionsQueryKey,
} from '../gen/hooks/sessions';
import {
	getStageWorkQueryKey,
	getStageWorksQueryKey,
} from '../gen/hooks/stageWorks';
import {
	getStageQueryKey,
	getStagesOptionsQueryKey,
	getStagesQueryKey,
} from '../gen/hooks/stages';
import {
	getUnitMeasureQueryKey,
	getUnitMeasuresOptionsQueryKey,
	getUnitMeasuresQueryKey,
} from '../gen/hooks/unitMeasures';
import {
	getUserQueryKey,
	getUsersOptionsQueryKey,
	getUsersQueryKey,
} from '../gen/hooks/users';
import {
	getWorkResourceQueryKey,
	getWorkResourcesQueryKey,
} from '../gen/hooks/workResources';
import {
	getWorkQueryKey,
	getWorksOptionsQueryKey,
	getWorksQueryKey,
} from '../gen/hooks/works';

import {
	AttachmentableEntity,
	AuditableEntity,
	CommentableEntity,
	ConfigurationKey,
	FileEntity,
	TaskableEntity,
} from '../gen';
import {
	getArchitecturalProjectOptionsQueryKey,
	getArchitecturalProjectQueryKey,
	getArchitecturalProjectsQueryKey,
	getLabelsOnArchitecturalProjectQueryKey,
} from '../gen/hooks/architecturalProjects';
import {
	getAttachmentQueryKey,
	getAttachmentsQueryKey,
} from '../gen/hooks/attachments';
import { getAuditTrailsQueryKey } from '../gen/hooks/auditTrails';
import { getCommentQueryKey, getCommentsQueryKey } from '../gen/hooks/comments';
import {
	getCounterpartiesQueryKey,
	getCounterpartyOptionsQueryKey,
	getCounterpartyQueryKey,
} from '../gen/hooks/counterparties';
import {
	getCounterpartyContactQueryKey,
	getCounterpartyContactsQueryKey,
} from '../gen/hooks/counterpartyContacts';
import {
	getFinancialAccountQueryKey,
	getFinancialAccountsOptionsQueryKey,
	getFinancialAccountsQueryKey,
} from '../gen/hooks/financialAccounts';
import {
	getFinancialArticleQueryKey,
	getFinancialArticlesOptionsQueryKey,
	getFinancialArticlesQueryKey,
} from '../gen/hooks/financialArticles';
import {
	getCompanyLegalEntitiesQueryKey,
	getCompanyLegalEntityOptionsQueryKey,
	getCompanyLegalEntityQueryKey,
} from '../gen/hooks/legalEntities';
import {
	getProjectAgreementQueryKey,
	getProjectAgreementsQueryKey,
} from '../gen/hooks/projectAgreements';
import {
	getProjectMemberQueryKey,
	getProjectMembersQueryKey,
} from '../gen/hooks/projectMembers';
import {
	getProjectReportQueryKey,
	getProjectReportsQueryKey,
} from '../gen/hooks/projectReports';
import {
	getLabelsOnProjectQueryKey,
	getProjectOptionsQueryKey,
	getProjectQueryKey,
	getProjectsQueryKey,
} from '../gen/hooks/projects';
import {
	getProjectResourceQueryKey,
	getProjectResourcesQueryKey,
} from '../gen/hooks/projectsResources';
import {
	getProjectStageQueryKey,
	getProjectStagesQueryKey,
} from '../gen/hooks/projectsStages';
import {
	getProjectWorkQueryKey,
	getProjectWorksQueryKey,
} from '../gen/hooks/projectsWorks';
import {
	getSupplyOrderQueryKey,
	getSupplyOrdersQueryKey,
} from '../gen/hooks/supplyOrders';

import {
	getResourceSupplierQueryKey,
	getResourceSuppliersQueryKey,
} from '../gen/hooks/resourceSuppliers';
import { getStorageItemsQueryKey } from '../gen/hooks/storage';
import { getStorageObjectQueryKey } from '../gen/hooks/storageObjects';
import {
	getLabelsOnTaskQueryKey,
	getTaskQueryKey,
	getTasksOptionsQueryKey,
	getTasksQueryKey,
} from '../gen/hooks/tasks';
import { getTaskEntitiesQueryKey } from '../gen/hooks/tasksEntities';
import {
	getTransactionQueryKey,
	getTransactionsOptionsQueryKey,
	getTransactionsQueryKey,
} from '../gen/hooks/transactions';
import {
	getSubcontractorOnWorkQueryKey,
	getWorkSubcontractorsQueryKey,
} from '../gen/hooks/workSubcontractors';
import type { Invalidations } from '../gen/invalidations';

import { getOAuthAccountsQueryKey } from '../gen/hooks/oauthAccounts';
import {
	getPlanPaymentQueryKey,
	getPlanPaymentsQueryKey,
} from '../gen/hooks/planPayments';
import { getProjectWorkChecklistItemsQueryKey } from '../gen/hooks/projectWorkChecklistItems';
// import { getProjectWorkReportQueryKey } from '../gen/hooks/projectWorkReports';

import {
	getArchitecturalProjectMemberQueryKey,
	getArchitecturalProjectMembersQueryKey,
} from '../gen/hooks/architecturalProjectMembers';
import {
	getCashFlowQueryKey,
	getCashFlowsQueryKey,
} from '../gen/hooks/cashFlows';
import { getConfigurationDocumentTemplatesQueryKey } from '../gen/hooks/documentTemplates';
import {
	getPaymentStageQueryKey,
	getPaymentStagesQueryKey,
} from '../gen/hooks/paymentStages';
import { getProjectAgreementOnSpecificationLinesQueryKey } from '../gen/hooks/projectAgreementsOnSpecificationLines';
import {
	getProjectContactQueryKey,
	getProjectContactsQueryKey,
} from '../gen/hooks/projectContacts';
import { getProjectDocumentationFilesQueryKey } from '../gen/hooks/projectDocumentationFiles';
import {
	getProjectIssueQueryKey,
	getProjectIssuesQueryKey,
} from '../gen/hooks/projectIssues';
import { getProjectLabelsQueryKey } from '../gen/hooks/projectLabels';
import { getProjectMediaQueryKey } from '../gen/hooks/projectMedia';
import { getProjectSpecificationLinesQueryKey } from '../gen/hooks/projectSpecificationLines';
import { getProjectSpecificationSectionsQueryKey } from '../gen/hooks/projectSpecificationSections';
import { getProjectStageChecklistItemsQueryKey } from '../gen/hooks/projectStageChecklistItems';
import { getServiceQueryKey, getServicesQueryKey } from '../gen/hooks/services';
import { getSettingQueryKey, getSettingsQueryKey } from '../gen/hooks/settings';
import {
	getSupplyRequestQueryKey,
	getSupplyRequestsQueryKey,
} from '../gen/hooks/supplyRequests';
import { getTaskLabelsQueryKey } from '../gen/hooks/taskLabels';
import { getWorkActQueryKey, getWorkActsQueryKey } from '../gen/hooks/workActs';

const getInvalidationForMutation = <
	T extends keyof Invalidations = keyof Invalidations,
>({
	mutationName,
	queryClient,
}: {
	mutationName: T;
	queryClient: QueryClient;
}) => {
	const invalidations: Partial<Invalidations> = {
		/// Auth
		useSignIn: async () => {
			await queryClient.invalidateQueries({});
		},
		useSignOut: async () => {
			await queryClient.invalidateQueries({});
		},
		useRevokeAllSessions: async () => {
			await queryClient.invalidateQueries({
				queryKey: getSessionsQueryKey(),
			});
		},
		useRevokeSession: async () => {
			await queryClient.invalidateQueries({
				queryKey: getSessionsQueryKey(),
			});
		},
		useChangePassword: async () => {
			await queryClient.invalidateQueries({
				queryKey: getCurrentSessionQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getSessionsQueryKey(),
			});
		},
		useDeletePassword: async () => {
			await queryClient.invalidateQueries({
				queryKey: getCurrentSessionQueryKey(),
			});
		},
		/// OAuth
		useUnlinkOAuthAccount: async () => {
			await queryClient.invalidateQueries({
				queryKey: getOAuthAccountsQueryKey(),
			});
		},
		/// Contacts
		useCreateContact: async () => {
			await queryClient.invalidateQueries({
				queryKey: getContactsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getContactsOptionsQueryKey(),
			});
		},
		useUpdateContact: async (contact) => {
			if (contact.userId) {
				await queryClient.invalidateQueries({
					queryKey: getUserQueryKey(contact.userId),
				});
			}
			await queryClient.invalidateQueries({
				queryKey: getContactsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getContactsOptionsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getContactQueryKey(contact.id),
			});
		},
		useDeleteContact: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getContactsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getContactsOptionsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getContactQueryKey(params.id),
			});
		},
		/// Social Networks
		useCreateContactSocialNetwork: async (data) => {
			await queryClient.invalidateQueries({
				queryKey: getContactQueryKey(data.contactId),
			});
		},
		useUpdateContactSocialNetwork: async (data) => {
			await queryClient.invalidateQueries({
				queryKey: getContactQueryKey(data.contactId),
			});
		},
		useDeleteContactSocialNetwork: async (data) => {
			await queryClient.invalidateQueries({
				queryKey: getContactQueryKey(data.contactId),
			});
		},
		/// Projects
		useCreateProject: async () => {
			await queryClient.invalidateQueries({
				queryKey: getProjectsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getProjectOptionsQueryKey(),
			});
		},
		useUpdateProject: async (project) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getProjectQueryKey(project.id),
			});
			await queryClient.invalidateQueries({
				queryKey: getProjectOptionsQueryKey(),
			});
		},
		useGenerateProjectContract: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectQueryKey(params.id),
			});
		},
		useDeleteProject: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getProjectQueryKey(params.id),
			});
			await queryClient.invalidateQueries({
				queryKey: getProjectOptionsQueryKey(),
			});
		},
		// Project Documentation
		useCreateProjectDocumentationFile: async (data) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectDocumentationFilesQueryKey(data.projectId),
			});
		},
		useUpdateProjectDocumentationFile: async (data) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectDocumentationFilesQueryKey(data.projectId),
			});
		},
		// Project Reports
		useCreateProjectReport: async (report) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectReportsQueryKey({
					projectId: report.projectId,
				}),
			});
		},
		useUpdateProjectReport: async (report) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectReportsQueryKey({
					projectId: report.projectId,
				}),
			});
			await queryClient.invalidateQueries({
				queryKey: getProjectReportQueryKey(report.id),
			});
		},
		useDeleteProjectReport: async (report) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectReportsQueryKey({
					projectId: report.projectId,
				}),
			});
		},
		// Project Issues
		useCreateProjectIssue: async (issue) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectIssuesQueryKey({}),
			});
		},
		useUpdateProjectIssue: async (issue) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectIssuesQueryKey({}),
			});
			await queryClient.invalidateQueries({
				queryKey: getProjectIssueQueryKey(issue.id),
			});
		},
		useDeleteProjectIssue: async (issue) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectIssuesQueryKey({}),
			});
		},
		/// Project Stages
		useCreateProjectStage: async (projectStage) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectStagesQueryKey(projectStage.projectId),
			});
		},
		useUpdateProjectStage: async (projectStage) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectStagesQueryKey(projectStage.projectId),
			});
			await queryClient.invalidateQueries({
				queryKey: getProjectStageQueryKey(projectStage.id),
			});
		},

		useDeleteProjectStage: async (projectStage) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectStagesQueryKey(projectStage.projectId),
			});
			await queryClient.invalidateQueries({
				queryKey: getProjectStageQueryKey(projectStage.id),
			});
		},
		useCreateProjectStageChecklistItem: async (checklist) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectStageChecklistItemsQueryKey(checklist.stageId),
			});
		},
		useUpdateProjectStageChecklistItem: async (checklist) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectStageChecklistItemsQueryKey(checklist.stageId),
			});
		},
		useDeleteProjectStageChecklistItem: async (checklist) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectStageChecklistItemsQueryKey(checklist.stageId),
			});
		},
		/// ProjectWorks
		useCreateProjectWork: async (projectWork) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectWorksQueryKey({
					stageId: projectWork.stageId,
				}),
			});
			// await queryClient.invalidateQueries({
			//   queryKey: getProjectWorksOptionsQueryKey(),
			// });
		},
		useUpdateProjectWork: async (projectWork) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectWorksQueryKey({
					stageId: projectWork.stageId,
				}),
			});
			await queryClient.invalidateQueries({
				queryKey: getProjectWorksQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getProjectWorkQueryKey(projectWork.id),
			});
			// await queryClient.invalidateQueries({
			//   queryKey: getProjectWorkOptionsQueryKey(),
			// });
		},

		useDeleteProjectWork: async (projectWork) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectWorksQueryKey({
					stageId: projectWork.stageId,
				}),
			});
			await queryClient.invalidateQueries({
				queryKey: getProjectWorkQueryKey(projectWork.id),
			});
			// await queryClient.invalidateQueries({
			//   queryKey: getProjectWorkOptionsQueryKey(),
			// });
		},
		useCreateProjectWorkChecklistItem: async (checklist) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectWorkChecklistItemsQueryKey(checklist.workId),
			});
		},
		useUpdateProjectWorkChecklistItem: async (checklist) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectWorkChecklistItemsQueryKey(checklist.workId),
			});
		},
		useDeleteProjectWorkChecklistItem: async (checklist) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectWorkChecklistItemsQueryKey(checklist.workId),
			});
		},
		/// Project Resources

		useCreateProjectResource: async (projectResource) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectResourcesQueryKey({
					workId: projectResource.workId,
				}),
			});
		},
		useUpdateProjectResource: async (projectResource) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectResourcesQueryKey({
					workId: projectResource.workId,
				}),
			});
			await queryClient.invalidateQueries({
				queryKey: getProjectResourcesQueryKey(),
			});

			await queryClient.invalidateQueries({
				queryKey: getProjectResourceQueryKey(projectResource.id),
			});
		},

		useDeleteProjectResource: async (resource, params) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectResourcesQueryKey({
					workId: resource.workId,
				}),
			});
			await queryClient.invalidateQueries({
				queryKey: getProjectResourceQueryKey(params.id),
			});
		},
		// Project Members
		useCreateProjectMember: async (member) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectMembersQueryKey(member.projectId),
			});
			await queryClient.invalidateQueries({
				queryKey: getContactsOptionsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getUsersQueryKey({ excludeWithProjectId: member.projectId }),
			});
		},
		// useUpdateProjectMember: async (member) => {
		// 	await queryClient.invalidateQueries({
		// 		queryKey: getProjectMembersQueryKey(member.projectId),
		// 	});
		// 	await queryClient.invalidateQueries({
		// 		queryKey: getProjectMemberQueryKey(member.projectId, member.user.id),
		// 	});
		// 	await queryClient.invalidateQueries({
		// 		queryKey: getUsersQueryKey({ projectId: member.projectId }),
		// 	});
		// },
		useDeleteProjectMember: async (_, variables) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectMembersQueryKey(variables.projectId),
			});
			await queryClient.invalidateQueries({
				queryKey: getUsersQueryKey({
					excludeWithProjectId: variables.projectId,
				}),
			});
			await queryClient.invalidateQueries({
				queryKey: getProjectMemberQueryKey(
					variables.projectId,
					variables.userId,
				),
			});
		},
		// Project Contacts
		useCreateProjectContacts: async (member) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectContactsQueryKey(member.projectId),
			});
			await queryClient.invalidateQueries({
				queryKey: getContactsOptionsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getUsersQueryKey({ excludeWithProjectId: member.projectId }),
			});
		},
		useUpdateProjectContact: async (member) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectContactsQueryKey(member.projectId),
			});
			await queryClient.invalidateQueries({
				queryKey: getProjectContactQueryKey(member.contactId, member.projectId),
			});
			await queryClient.invalidateQueries({
				queryKey: getUsersQueryKey({ excludeWithProjectId: member.projectId }),
			});
		},
		useDeleteProjectContact: async (_, variables) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectContactsQueryKey(variables.projectId),
			});
			await queryClient.invalidateQueries({
				queryKey: getUsersQueryKey({
					excludeWithProjectId: variables.projectId,
				}),
			});
			await queryClient.invalidateQueries({
				queryKey: getProjectContactQueryKey(
					variables.contactId,
					variables.projectId,
				),
			});
		},
		// Project Agreements
		useCreateProjectAgreement: async (agreement) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectAgreementsQueryKey(agreement.projectId),
			});
		},
		useUpdateProjectAgreement: async (agreement) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectAgreementsQueryKey(agreement.projectId),
			});
			await queryClient.invalidateQueries({
				queryKey: getProjectAgreementQueryKey(agreement.id),
			});
		},
		useGenerateProjectAgreementDocument: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectAgreementQueryKey(params.id),
			});
		},
		useDeleteProjectAgreement: async (agreement) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectAgreementsQueryKey(agreement.projectId),
			});

			await queryClient.invalidateQueries({
				queryKey: getProjectAgreementsQueryKey(agreement.projectId),
			});
			await queryClient.invalidateQueries({
				queryKey: getProjectAgreementQueryKey(agreement.id),
			});
		},
		// Project Agreement On Specification Line
		useCreateProjectAgreementOnSpecificationLine: async (data, params) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectAgreementOnSpecificationLinesQueryKey(
					params.agreementId,
				),
			});
		},
		useUpdateProjectAgreementOnSpecificationLine: async (data, params) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectAgreementOnSpecificationLinesQueryKey(
					params.agreementId,
				),
			});
		},
		useDeleteProjectAgreementOnSpecificationLine: async (data, params) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectAgreementOnSpecificationLinesQueryKey(
					params.agreementId,
				),
			});
		},
		/// Supply Requests
		useCreateSupplyRequest: async (data) => {
			await queryClient.invalidateQueries({
				queryKey: getSupplyRequestQueryKey(data.id),
			});
			await queryClient.invalidateQueries({
				queryKey: getSupplyRequestsQueryKey(),
			});
		},
		useUpdateSupplyRequest: async (data) => {
			await queryClient.invalidateQueries({
				queryKey: getSupplyRequestQueryKey(data.id),
			});
			await queryClient.invalidateQueries({
				queryKey: getSupplyRequestsQueryKey(),
			});
		},
		useDeleteSupplyRequest: async (data) => {
			await queryClient.invalidateQueries({
				queryKey: getSupplyRequestQueryKey(data.id),
			});
			await queryClient.invalidateQueries({
				queryKey: getSupplyRequestsQueryKey(),
			});
		},
		/// Supply Orders
		useCreateSupplyOrder: async (data) => {
			await queryClient.invalidateQueries({
				queryKey: getSupplyOrdersQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getProjectResourcesQueryKey({ projectId: data.projectId }),
			});
		},
		useUpdateSupplyOrder: async (order) => {
			await queryClient.invalidateQueries({
				queryKey: getSupplyOrdersQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getSupplyOrderQueryKey(order.id),
			});
			await queryClient.invalidateQueries({
				queryKey: getProjectResourcesQueryKey({ projectId: order.projectId }),
			});
		},

		useDeleteSupplyOrder: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getSupplyOrdersQueryKey(),
			});

			await queryClient.invalidateQueries({
				queryKey: getSupplyOrdersQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getSupplyOrderQueryKey(params.id),
			});
		},
		/// Supply Order Items
		useUpdateSupplyOrderItem: async (orderItem) => {
			await queryClient.invalidateQueries({
				queryKey: getSupplyOrderQueryKey(orderItem.supplyOrderId),
			});
		},
		/// Work Acts
		useCreateWorkAct: async (data) => {
			await queryClient.invalidateQueries({
				queryKey: getWorkActsQueryKey({ projectId: data.projectId }),
			});
		},
		useUpdateWorkAct: async (data) => {
			await queryClient.invalidateQueries({
				queryKey: getWorkActsQueryKey({ projectId: data.projectId }),
			});
			await queryClient.invalidateQueries({
				queryKey: getWorkActQueryKey(data.id),
			});
		},
		/// References
		// Bank Accounts
		useCreateFinancialAccount: async () => {
			await queryClient.invalidateQueries({
				queryKey: getFinancialAccountsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getFinancialAccountsOptionsQueryKey(),
			});
		},
		useUpdateFinancialAccount: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getFinancialAccountsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getFinancialAccountQueryKey(params.id),
			});
			await queryClient.invalidateQueries({
				queryKey: getFinancialAccountsOptionsQueryKey(),
			});
		},
		useDeleteFinancialAccount: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getFinancialAccountsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getFinancialAccountQueryKey(params.id),
			});
			await queryClient.invalidateQueries({
				queryKey: getFinancialAccountsOptionsQueryKey(),
			});
		},
		// Stages
		useCreateStage: async () => {
			await queryClient.invalidateQueries({
				queryKey: getStagesQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getStagesOptionsQueryKey(),
			});
		},
		useUpdateStage: async (stage) => {
			await queryClient.invalidateQueries({
				queryKey: getStagesQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getStagesOptionsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getStageQueryKey(stage.id),
			});
		},
		useDeleteStage: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getStagesQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getStagesOptionsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getStageQueryKey(params.id),
			});
		},
		// Works On Stages
		useCreateStageWork: async (workOnStage) => {
			await queryClient.invalidateQueries({
				queryKey: getStageWorksQueryKey(workOnStage.stageId),
			});
			await queryClient.invalidateQueries({
				queryKey: getWorksOptionsQueryKey({
					excludeWithStageId: workOnStage.stageId,
				}),
			});
		},
		useUpdateStageWork: async (workOnStage) => {
			await queryClient.invalidateQueries({
				queryKey: getStageWorksQueryKey(workOnStage.stageId),
			});
			await queryClient.invalidateQueries({
				queryKey: getStageWorkQueryKey(
					workOnStage.stageId,
					workOnStage.work.id,
				),
			});
		},
		useDeleteStageWork: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getStageWorksQueryKey(params.stageId),
			});
			await queryClient.invalidateQueries({
				queryKey: getStageWorkQueryKey(params.stageId, params.workId),
			});
		},
		// Works
		useCreateWork: async () => {
			await queryClient.invalidateQueries({
				queryKey: getWorksQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getWorksOptionsQueryKey(),
			});
		},
		useUpdateWork: async (work) => {
			await queryClient.invalidateQueries({
				queryKey: getWorksQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getWorksOptionsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getWorkQueryKey(work.id),
			});
		},
		useDeleteWork: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getWorksQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getWorksOptionsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getWorkQueryKey(params.id),
			});
		},
		// Resources On Works
		useCreateWorkResource: async (resourceOnWork) => {
			await queryClient.invalidateQueries({
				queryKey: getWorkResourcesQueryKey(resourceOnWork.workId),
			});
			await queryClient.invalidateQueries({
				queryKey: getResourcesOptionsQueryKey({
					excludeWithWorkId: resourceOnWork.workId,
				}),
			});
		},
		useUpdateWorkResource: async (resourceOnWork) => {
			await queryClient.invalidateQueries({
				queryKey: getWorkResourcesQueryKey(resourceOnWork.workId),
			});
			await queryClient.invalidateQueries({
				queryKey: getWorkResourceQueryKey(
					resourceOnWork.workId,
					resourceOnWork.resource.id,
				),
			});
		},
		useDeleteWorkResource: async (_, { workId, resourceId }) => {
			await queryClient.invalidateQueries({
				queryKey: getWorkResourcesQueryKey(workId),
			});
			await queryClient.invalidateQueries({
				queryKey: getWorkResourceQueryKey(workId, resourceId),
			});
		},
		// Subcontractors On Works
		useCreateWorkSubcontractor: async (subcontractorOnWork) => {
			await queryClient.invalidateQueries({
				queryKey: getWorkSubcontractorsQueryKey(subcontractorOnWork.workId),
			});
		},
		useUpdateWorkSubcontractor: async (subcontractorOnWork) => {
			await queryClient.invalidateQueries({
				queryKey: getWorkSubcontractorsQueryKey(subcontractorOnWork.workId),
			});
			await queryClient.invalidateQueries({
				queryKey: getSubcontractorOnWorkQueryKey(
					subcontractorOnWork.workId,
					subcontractorOnWork.subcontractor.id,
				),
			});
		},
		useDeleteWorkSubcontractor: async (_, { workId, subcontractorId }) => {
			await queryClient.invalidateQueries({
				queryKey: getWorkSubcontractorsQueryKey(workId),
			});
			await queryClient.invalidateQueries({
				queryKey: getSubcontractorOnWorkQueryKey(workId, subcontractorId),
			});
		},
		// Resources
		useCreateResource: async () => {
			await queryClient.invalidateQueries({
				queryKey: getResourcesQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getResourcesOptionsQueryKey(),
			});
		},
		useUpdateResource: async (resource) => {
			await queryClient.invalidateQueries({
				queryKey: getResourcesQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getResourcesOptionsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getResourceQueryKey(resource.id),
			});
		},
		useDeleteResource: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getResourcesQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getResourcesOptionsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getResourceQueryKey(params.id),
			});
		},
		// Suppliers on resources
		useCreateResourceSupplier: async (data) => {
			await queryClient.invalidateQueries({
				queryKey: getResourceSuppliersQueryKey(data.resourceId),
			});
		},
		useUpdateResourceSupplier: async (resource) => {
			await queryClient.invalidateQueries({
				queryKey: getResourceSuppliersQueryKey(resource.resourceId),
			});

			await queryClient.invalidateQueries({
				queryKey: getResourceSupplierQueryKey(
					resource.resourceId,
					resource.supplier.id,
				),
			});
		},
		useDeleteResourceSupplier: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getResourceSuppliersQueryKey(params.resourceId),
			});

			await queryClient.invalidateQueries({
				queryKey: getResourceSupplierQueryKey(
					params.resourceId,
					params.supplierId,
				),
			});
		},
		// Unit Measures
		useCreateUnitMeasure: async () => {
			await queryClient.invalidateQueries({
				queryKey: getUnitMeasuresQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getUnitMeasuresOptionsQueryKey(),
			});
		},
		useUpdateUnitMeasure: async (unitMeasure) => {
			await queryClient.invalidateQueries({
				queryKey: getUnitMeasuresQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getUnitMeasuresOptionsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getUnitMeasureQueryKey(unitMeasure.id),
			});
		},
		useDeleteUnitMeasure: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getUnitMeasuresQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getUnitMeasuresOptionsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getUnitMeasureQueryKey(params.id),
			});
		},
		// Companies
		useCreateCompanyLegalEntity: async () => {
			await queryClient.invalidateQueries({
				queryKey: getCompanyLegalEntitiesQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getCompanyLegalEntityOptionsQueryKey(),
			});
		},
		useUpdateCompanyLegalEntity: async (company) => {
			await queryClient.invalidateQueries({
				queryKey: getCompanyLegalEntitiesQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getCompanyLegalEntityOptionsQueryKey(),
			});

			await queryClient.invalidateQueries({
				queryKey: getCompanyLegalEntityQueryKey(company.id),
			});
		},
		useDeleteCompanyLegalEntity: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getCompanyLegalEntitiesQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getCompanyLegalEntityOptionsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getCompanyLegalEntityQueryKey(params.id),
			});
		},
		/// Counterparties
		useCreateCounterparty: async () => {
			await queryClient.invalidateQueries({
				queryKey: getCounterpartiesQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getCounterpartyOptionsQueryKey(),
			});
		},
		useUpdateCounterparty: async (counterparty) => {
			await queryClient.invalidateQueries({
				queryKey: getCounterpartiesQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getCounterpartyQueryKey(counterparty.id),
			});
			await queryClient.invalidateQueries({
				queryKey: getCounterpartyOptionsQueryKey(),
			});
		},
		useDeleteCounterparty: async (counterparty) => {
			await queryClient.invalidateQueries({
				queryKey: getCounterpartiesQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getCounterpartyQueryKey(counterparty.id),
			});
			await queryClient.invalidateQueries({
				queryKey: getCounterpartyOptionsQueryKey(),
			});
		},
		/// Contact on counterparty
		useCreateCounterpartyContact: async (contactOnCounterparty) => {
			await queryClient.invalidateQueries({
				queryKey: getCounterpartyContactsQueryKey(
					contactOnCounterparty.counterpartyId,
				),
			});
			await queryClient.invalidateQueries({
				queryKey: getContactsOptionsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getCounterpartyContactQueryKey(
					contactOnCounterparty.counterpartyId,
					contactOnCounterparty.contact.id,
				),
			});
		},
		useUpdateCounterpartyContact: async (contactOnCounterparty) => {
			await queryClient.invalidateQueries({
				queryKey: getCounterpartyContactsQueryKey(
					contactOnCounterparty.counterpartyId,
				),
			});
			await queryClient.invalidateQueries({
				queryKey: getCounterpartyContactQueryKey(
					contactOnCounterparty.counterpartyId,
					contactOnCounterparty.contact.id,
				),
			});
		},
		useDeleteCounterpartyContact: async (contactOnCounterparty) => {
			await queryClient.invalidateQueries({
				queryKey: getCounterpartyContactsQueryKey(
					contactOnCounterparty.counterpartyId,
				),
			});
			await queryClient.invalidateQueries({
				queryKey: getContactsOptionsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getCounterpartyContactQueryKey(
					contactOnCounterparty.counterpartyId,
					contactOnCounterparty.contact.id,
				),
			});
		},

		/// Notifications
		useUpdateNotification: async (notification) => {
			await queryClient.invalidateQueries({
				queryKey: getNotificationsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getNotificationQueryKey(notification.id),
			});
		},
		useArchiveAllNotifications: async () => {
			await queryClient.invalidateQueries({
				queryKey: getNotificationsQueryKey(),
			});
		},
		/// Storage
		useDeleteStorageObject: async (object) => {
			await queryClient.invalidateQueries({
				queryKey: getStorageObjectQueryKey(object.hash),
			});
		},
		// Folders
		// Files
		useCreateFile: async (file) => {
			await queryClient.invalidateQueries({
				queryKey: [{ url: '/api/storage' }],
			});
			await queryClient.invalidateQueries({
				queryKey: getFoldersQueryKey({ parentId: file.folderId || 0 }),
			});
			await queryClient.invalidateQueries({
				queryKey: getFolderQueryKey(file.folderId || 0),
			});
			await queryClient.invalidateQueries({
				queryKey: getStorageItemsQueryKey({
					folderId: file.folderId || 0,
				}),
			});
			await queryClient.invalidateQueries({
				queryKey: getFilesQueryKey(),
			});
		},
		// useChangeFileVisibility: async (file) => {
		// 	// 	await queryClient.invalidateQueries({
		// 	// 		queryKey: [{ url: '/api/storage' }],
		// 	// 	});
		// 	// 	await queryClient.invalidateQueries({
		// 	// 		queryKey: getFoldersQueryKey({ parentId: file.folderId || 0 }),
		// 	// 	});
		// 	// 	await queryClient.invalidateQueries({
		// 	// 		queryKey: getFolderQueryKey(file.folderId || 0),
		// 	// 	});
		// 	// 	await queryClient.invalidateQueries({
		// 	// 		queryKey: getStorageItemsQueryKey({
		// 	// 			folderId: file.folderId || 0,
		// 	// 		}),
		// 	// 	});
		// 	await queryClient.invalidateQueries({
		// 		queryKey: getFilesQueryKey(),
		// 	});
		// },
		useCreateFileVersion: async (file) => {
			await queryClient.invalidateQueries({
				queryKey: [{ url: '/api/storage' }],
			});
			await queryClient.invalidateQueries({
				queryKey: getFoldersQueryKey({ parentId: file.folderId || 0 }),
			});
			await queryClient.invalidateQueries({
				queryKey: getFolderQueryKey(file.folderId || 0),
			});
			await queryClient.invalidateQueries({
				queryKey: getStorageItemsQueryKey({
					folderId: file.folderId || 0,
				}),
			});
			await queryClient.invalidateQueries({
				queryKey: getFileQueryKey(file.id),
			});
			await queryClient.invalidateQueries({
				queryKey: getFilesQueryKey(),
			});
		},

		useCreateFiles: async (files, params) => {
			await queryClient.invalidateQueries({
				queryKey: [{ url: '/api/storage' }],
			});
			for (const file of params.data) {
				await queryClient.invalidateQueries({
					queryKey: getFoldersQueryKey({ parentId: file.folderId || 0 }),
				});
				await queryClient.invalidateQueries({
					queryKey: getFolderQueryKey(file.folderId || 0),
				});
				await queryClient.invalidateQueries({
					queryKey: getStorageItemsQueryKey({
						folderId: file.folderId || 0,
					}),
				});
				await queryClient.invalidateQueries({
					queryKey: getFilesQueryKey(),
				});
			}
		},
		useUpdateFile: async (file) => {
			await queryClient.invalidateQueries({
				queryKey: [{ url: '/api/storage' }],
			});
			await queryClient.invalidateQueries({
				queryKey: getFilesQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getFoldersQueryKey({ parentId: file.folderId || 0 }),
			});
			await queryClient.invalidateQueries({
				queryKey: getFolderQueryKey(file.folderId || 0),
			});
			await queryClient.invalidateQueries({
				queryKey: getFileQueryKey(file.id),
			});
		},
		useUpdateFiles: async (files) => {
			for (const file of files) {
				await queryClient.invalidateQueries({
					queryKey: [{ url: '/api/storage' }],
				});
				await queryClient.invalidateQueries({
					queryKey: getFilesQueryKey(),
				});
				await queryClient.invalidateQueries({
					queryKey: getFoldersQueryKey({ parentId: file.folderId || 0 }),
				});
				await queryClient.invalidateQueries({
					queryKey: getFolderQueryKey(file.folderId || 0),
				});
				await queryClient.invalidateQueries({
					queryKey: getFileQueryKey(file.id),
				});
			}
		},

		useDeleteFile: async (file, variables) => {
			await queryClient.invalidateQueries({
				queryKey: [{ url: '/api/storage' }],
			});
			await queryClient.invalidateQueries({
				queryKey: getFilesQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getFoldersQueryKey({ parentId: file.folderId || 0 }),
			});
			await queryClient.invalidateQueries({
				queryKey: getFolderQueryKey(file.folderId || 0),
			});
			await queryClient.invalidateQueries({
				queryKey: getFileQueryKey(variables.id),
			});
		},
		useDeleteFiles: async (files, variables) => {
			await queryClient.invalidateQueries({
				queryKey: [{ url: '/api/storage' }],
			});
			await queryClient.invalidateQueries({
				queryKey: getFilesQueryKey(),
			});
			for (const file of files) {
				await queryClient.invalidateQueries({
					queryKey: getFoldersQueryKey({ parentId: file.folderId || 0 }),
				});
				await queryClient.invalidateQueries({
					queryKey: getFolderQueryKey(file.folderId || 0),
				});
				await queryClient.invalidateQueries({
					queryKey: getFileQueryKey(file.id),
				});
			}
		},
		useCopyFile: async (file, variables) => {
			await queryClient.invalidateQueries({
				queryKey: [{ url: '/api/storage' }],
			});
			await queryClient.invalidateQueries({
				queryKey: getFilesQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getFoldersQueryKey({ parentId: file.folderId || 0 }),
			});
			await queryClient.invalidateQueries({
				queryKey: getFolderQueryKey(file.folderId || 0),
			});
			await queryClient.invalidateQueries({
				queryKey: getFileQueryKey(variables.id),
			});
		},
		useCreateProjectMedia: async (file) => {
			await queryClient.invalidateQueries({
				queryKey: [{ url: '/api/storage' }],
			});
			await queryClient.invalidateQueries({
				queryKey: getFoldersQueryKey({
					parentId: (file as unknown as FileEntity).folderId || 0,
				}),
			});
			await queryClient.invalidateQueries({
				queryKey: getFolderQueryKey(
					(file as unknown as FileEntity).folderId || 0,
				),
			});
			await queryClient.invalidateQueries({
				queryKey: getStorageItemsQueryKey({
					folderId: (file as unknown as FileEntity).folderId || 0,
				}),
			});
			await queryClient.invalidateQueries({
				queryKey: getFilesQueryKey(),
			});
		},
		useUpdateProjectMedia: async (file, params) => {
			await queryClient.invalidateQueries({
				queryKey: [{ url: '/api/storage' }],
			});
			await queryClient.invalidateQueries({
				queryKey: getFoldersQueryKey({
					parentId: (file as unknown as FileEntity).folderId || 0,
				}),
			});
			await queryClient.invalidateQueries({
				queryKey: getFolderQueryKey(
					(file as unknown as FileEntity).folderId || 0,
				),
			});
			await queryClient.invalidateQueries({
				queryKey: getStorageItemsQueryKey({
					folderId: (file as unknown as FileEntity).folderId || 0,
				}),
			});
			await queryClient.invalidateQueries({
				queryKey: getFilesQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getProjectMediaQueryKey(),
			});
		},
		useCreateProjectMediaFromFile: async (file) => {
			await queryClient.invalidateQueries({
				queryKey: [{ url: '/api/storage' }],
			});
			await queryClient.invalidateQueries({
				queryKey: getFoldersQueryKey({
					parentId: (file as unknown as FileEntity).folderId || 0,
				}),
			});
			await queryClient.invalidateQueries({
				queryKey: getFolderQueryKey(
					(file as unknown as FileEntity).folderId || 0,
				),
			});
			await queryClient.invalidateQueries({
				queryKey: getStorageItemsQueryKey({
					folderId: (file as unknown as FileEntity).folderId || 0,
				}),
			});
			await queryClient.invalidateQueries({
				queryKey: getFilesQueryKey(),
			});
		},
		useCreateManyProjectMediaFromFile: async (files) => {
			await queryClient.invalidateQueries({
				queryKey: [{ url: '/api/storage' }],
			});
			for (const file of files) {
				await queryClient.invalidateQueries({
					queryKey: getFoldersQueryKey({
						parentId: (file as unknown as FileEntity).folderId || 0,
					}),
				});
				await queryClient.invalidateQueries({
					queryKey: getFolderQueryKey(
						(file as unknown as FileEntity).folderId || 0,
					),
				});
				await queryClient.invalidateQueries({
					queryKey: getStorageItemsQueryKey({
						folderId: (file as unknown as FileEntity).folderId || 0,
					}),
				});
			}

			await queryClient.invalidateQueries({
				queryKey: getFilesQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getProjectMediaQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: [{ url: '/api/project-media-files' }],
			});
		},
		useCreateProjectMediaBulk: async (file, variables) => {
			await queryClient.invalidateQueries({
				queryKey: [{ url: '/api/storage' }],
			});
			await queryClient.invalidateQueries({
				queryKey: [{ url: '/api/project-media-files' }],
			});
			await queryClient.invalidateQueries({
				queryKey: getFoldersQueryKey({
					parentId: (file as unknown as FileEntity).folderId || 0,
				}),
			});
			await queryClient.invalidateQueries({
				queryKey: getFolderQueryKey(
					(file as unknown as FileEntity).folderId || 0,
				),
			});
			if (variables.data.data[0]?.folderId) {
				await queryClient.invalidateQueries({
					queryKey: getFolderQueryKey(variables.data.data[0]?.folderId),
				});
			}
			await queryClient.invalidateQueries({
				queryKey: getStorageItemsQueryKey({
					folderId: (file as unknown as FileEntity).folderId || 0,
				}),
			});
			await queryClient.invalidateQueries({
				queryKey: getFilesQueryKey(),
			});
		},
		useDeleteProjectMedia: async (file) => {
			await queryClient.invalidateQueries({
				queryKey: [{ url: '/api/storage' }],
			});
			await queryClient.invalidateQueries({
				queryKey: getFoldersQueryKey({
					parentId: (file as unknown as FileEntity).folderId || 0,
				}),
			});
			await queryClient.invalidateQueries({
				queryKey: getFolderQueryKey(
					(file as unknown as FileEntity).folderId || 0,
				),
			});
			await queryClient.invalidateQueries({
				queryKey: getStorageItemsQueryKey({
					folderId: (file as unknown as FileEntity).folderId || 0,
				}),
			});
			await queryClient.invalidateQueries({
				queryKey: getFilesQueryKey(),
			});
		},
		/// Finances
		// Transactions
		useCreateTransaction: async (transaction) => {
			await queryClient.invalidateQueries({
				queryKey: getTransactionsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getTransactionsOptionsQueryKey(),
			});

			await queryClient.invalidateQueries({
				queryKey: getFinancialAccountsQueryKey(),
			});
			if (transaction.fromAccount) {
				await queryClient.invalidateQueries({
					queryKey: getFinancialAccountQueryKey(transaction.fromAccount.id),
				});
			}
			if (transaction.toAccount) {
				await queryClient.invalidateQueries({
					queryKey: getFinancialAccountQueryKey(transaction.toAccount.id),
				});
			}
		},
		useUpdateTransaction: async (transaction) => {
			await queryClient.invalidateQueries({
				queryKey: getTransactionsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getTransactionQueryKey(transaction.id),
			});
			await queryClient.invalidateQueries({
				queryKey: getTransactionsOptionsQueryKey(),
			});

			await queryClient.invalidateQueries({
				queryKey: getFinancialAccountsQueryKey(),
			});
			if (transaction.fromAccount) {
				await queryClient.invalidateQueries({
					queryKey: getFinancialAccountQueryKey(transaction.fromAccount.id),
				});
			}
			if (transaction.toAccount) {
				await queryClient.invalidateQueries({
					queryKey: getFinancialAccountQueryKey(transaction.toAccount.id),
				});
			}
		},
		useDeleteTransaction: async (transaction, params) => {
			await queryClient.invalidateQueries({
				queryKey: getTransactionsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getTransactionQueryKey(params.id),
			});
			await queryClient.invalidateQueries({
				queryKey: getTransactionsOptionsQueryKey(),
			});

			await queryClient.invalidateQueries({
				queryKey: getFinancialAccountsQueryKey(),
			});
			if (transaction.fromAccount) {
				await queryClient.invalidateQueries({
					queryKey: getFinancialAccountQueryKey(transaction.fromAccount.id),
				});
			}
			if (transaction.toAccount) {
				await queryClient.invalidateQueries({
					queryKey: getFinancialAccountQueryKey(transaction.toAccount.id),
				});
			}
		},
		// Financial Articles
		useCreateFinancialArticle: async () => {
			await queryClient.invalidateQueries({
				queryKey: getFinancialArticlesQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getFinancialArticlesOptionsQueryKey(),
			});
		},
		useUpdateFinancialArticle: async (transaction) => {
			await queryClient.invalidateQueries({
				queryKey: getFinancialArticlesQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getFinancialArticleQueryKey(transaction.id),
			});
			await queryClient.invalidateQueries({
				queryKey: getFinancialArticlesOptionsQueryKey(),
			});
		},
		useDeleteFinancialArticle: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getFinancialArticlesQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getFinancialArticleQueryKey(params.id),
			});
			await queryClient.invalidateQueries({
				queryKey: getFinancialArticlesOptionsQueryKey(),
			});
		},
		/// Attachments
		useCreateAttachments: async (data, vars) => {
			await queryClient.invalidateQueries({
				queryKey: getAttachmentsQueryKey({
					entityId: vars.data.entityId,
					entityType: vars.data.entityType,
				}),
			});
			if (vars.data.entityType === AttachmentableEntity.Task) {
				await queryClient.invalidateQueries({
					queryKey: getTaskQueryKey(vars.data.entityId),
				});
				await queryClient.invalidateQueries({
					queryKey: getTasksQueryKey(),
				});
			}
			if (vars.data.entityType === AttachmentableEntity.PlanPayment) {
				await queryClient.invalidateQueries({
					queryKey: getPlanPaymentQueryKey(vars.data.entityId),
				});
				await queryClient.invalidateQueries({
					queryKey: getPlanPaymentsQueryKey(),
				});
			}
			if (vars.data.entityType === AttachmentableEntity.Comment) {
				await queryClient.invalidateQueries({
					queryKey: getCommentQueryKey(vars.data.entityId),
				});
				await queryClient.invalidateQueries({
					queryKey: ['api/comments'],
				});
			}
			if (vars.data.entityType === AttachmentableEntity.Contact) {
				await queryClient.invalidateQueries({
					queryKey: getContactQueryKey(vars.data.entityId),
				});
				await queryClient.invalidateQueries({
					queryKey: getContactsQueryKey(),
				});
			}
			if (vars.data.entityType === AttachmentableEntity.Transaction) {
				await queryClient.invalidateQueries({
					queryKey: getTransactionQueryKey(vars.data.entityId),
				});
				await queryClient.invalidateQueries({
					queryKey: getTransactionsQueryKey(),
				});
			}
			if (vars.data.entityType === AttachmentableEntity.ProjectReport) {
				await queryClient.invalidateQueries({
					queryKey: getProjectReportQueryKey(vars.data.entityId),
				});
				await queryClient.invalidateQueries({
					queryKey: getProjectReportsQueryKey(),
				});
			}
			// if (vars.entityType === PathAttachmentableEntity['work-reports']) {
			// await queryClient.invalidateQueries({
			// 	queryKey: getProjectWorkReportQueryKey(vars.entityId),
			// });
			// await queryClient.invalidateQueries({
			// 	queryKey: getProjectWorkReportsQueryKey(),
			// });
			// }
		},
		useCreateAttachment: async (attachment, vars) => {
			await queryClient.invalidateQueries({
				queryKey: getAttachmentsQueryKey({
					entityId: vars.data.entityId,
					entityType: vars.data.entityType,
				}),
			});
			if (vars.data.entityType === AttachmentableEntity.Task) {
				await queryClient.invalidateQueries({
					queryKey: getTaskQueryKey(vars.data.entityId),
				});
				await queryClient.invalidateQueries({
					queryKey: getTasksQueryKey(),
				});
			}
			if (vars.data.entityType === AttachmentableEntity.PlanPayment) {
				await queryClient.invalidateQueries({
					queryKey: getPlanPaymentQueryKey(vars.data.entityId),
				});
				await queryClient.invalidateQueries({
					queryKey: getPlanPaymentsQueryKey(),
				});
			}
			if (vars.data.entityType === AttachmentableEntity.Comment) {
				await queryClient.invalidateQueries({
					queryKey: ['api/comments'],
				});
				await queryClient.invalidateQueries({
					queryKey: getCommentQueryKey(vars.data.entityId),
				});
			}
			if (vars.data.entityType === AttachmentableEntity.Contact) {
				await queryClient.invalidateQueries({
					queryKey: getContactQueryKey(vars.data.entityId),
				});
				await queryClient.invalidateQueries({
					queryKey: getContactsQueryKey(),
				});
			}
			if (vars.data.entityType === AttachmentableEntity.Transaction) {
				await queryClient.invalidateQueries({
					queryKey: getTransactionQueryKey(vars.data.entityId),
				});
				await queryClient.invalidateQueries({
					queryKey: getTransactionsQueryKey(),
				});
			}
		},
		useUpdateAttachment: async (attachment) => {
			if (attachment.entityType && attachment.entityId) {
				await queryClient.invalidateQueries({
					queryKey: getAttachmentsQueryKey({
						entityId: attachment.entityId,
						entityType: attachment.entityType,
					}),
				});
			}
			await queryClient.invalidateQueries({
				queryKey: getAttachmentQueryKey(attachment.id),
			});
		},
		useDeleteAttachment: async (attachment, vars) => {
			if (attachment.entityType && attachment.entityId) {
				await queryClient.invalidateQueries({
					queryKey: getAttachmentsQueryKey({
						entityId: attachment.entityId,
						entityType: attachment.entityType,
					}),
				});
			}
			await queryClient.invalidateQueries({
				queryKey: [{ url: '/api/attachments' }],
			});
			await queryClient.invalidateQueries({
				queryKey: getAttachmentQueryKey(vars.id),
			});
			if (attachment.entityType === AttachmentableEntity.Task) {
				await queryClient.invalidateQueries({
					queryKey: getTasksQueryKey(),
				});
				if (attachment.entityId) {
					await queryClient.invalidateQueries({
						queryKey: getTaskQueryKey(attachment.entityId),
					});
				}
			}
			if (attachment.entityType === AttachmentableEntity.Contact) {
				await queryClient.invalidateQueries({
					queryKey: getContactsQueryKey(),
				});
				if (attachment.entityId) {
					await queryClient.invalidateQueries({
						queryKey: getContactQueryKey(attachment.entityId),
					});
				}
			}
			if (attachment.entityType === AttachmentableEntity.PlanPayment) {
				await queryClient.invalidateQueries({
					queryKey: getPlanPaymentsQueryKey(),
				});
				if (attachment.entityId) {
					await queryClient.invalidateQueries({
						queryKey: getPlanPaymentQueryKey(attachment.entityId),
					});
				}
			}
			if (attachment.entityType === AttachmentableEntity.Comment) {
				await queryClient.invalidateQueries({
					queryKey: ['api/comments'],
				});
			}
			if (attachment.entityType === AttachmentableEntity.Transaction) {
				await queryClient.invalidateQueries({
					queryKey: getTransactionsQueryKey(),
				});
				if (attachment.entityId) {
					await queryClient.invalidateQueries({
						queryKey: getTransactionQueryKey(attachment.entityId),
					});
				}
			}
			// TODO
			// if (attachment.entityType === AttachmentableEntity.projectReport) {
			//   await queryClient.invalidateQueries({
			//     queryKey: getProjectReportsQueryKey(),
			//   });
			//   if (attachment.entityId) {
			//     await queryClient.invalidateQueries({
			//       queryKey: getProjectReportQueryKey(attachment.entityId),
			//     });
			//   }
			// }
			if (attachment.entityType === AttachmentableEntity.Comment) {
				await queryClient.invalidateQueries({
					queryKey: [{ url: '/api/comments' }],
				});
				if (attachment.entityId) {
					await queryClient.invalidateQueries({
						queryKey: getCommentQueryKey(attachment.entityId),
					});
				}
			}
		},
		/// Comments
		useCreateComment: async (comment, params) => {
			await queryClient.invalidateQueries({
				queryKey: [{ url: '/api/comments' }],
			});
			await queryClient.invalidateQueries({
				queryKey: getCommentsQueryKey({
					entityId: comment.entityId ?? undefined,
					entityType: comment.entityType ?? undefined,
				}),
			});
			if (comment.entityType === CommentableEntity.Task) {
				if (comment.entityId) {
					await queryClient.invalidateQueries({
						queryKey: getTaskQueryKey(comment.entityId),
					});
				}
				await queryClient.invalidateQueries({
					queryKey: getTasksQueryKey(),
				});
			}
			if (comment.entityType === CommentableEntity.PlanPayment) {
				if (comment.entityId) {
					await queryClient.invalidateQueries({
						queryKey: getPlanPaymentQueryKey(comment.entityId),
					});
				}
				await queryClient.invalidateQueries({
					queryKey: getPlanPaymentsQueryKey(),
				});
			}
			if (comment.entityType === CommentableEntity.Contact) {
				if (comment.entityId) {
					await queryClient.invalidateQueries({
						queryKey: getContactQueryKey(comment.entityId),
					});
				}
				await queryClient.invalidateQueries({
					queryKey: getContactsQueryKey(),
				});
			}
			if (comment.entityType === CommentableEntity.ProjectReport) {
				if (comment.entityId) {
					await queryClient.invalidateQueries({
						queryKey: getProjectReportQueryKey(comment.entityId),
					});
				}
				await queryClient.invalidateQueries({
					queryKey: getProjectReportsQueryKey(),
				});
			}
			if (comment.entityType === CommentableEntity.ProjectIssue) {
				if (comment.entityId) {
					await queryClient.invalidateQueries({
						queryKey: getProjectIssueQueryKey(comment.entityId),
					});
				}
				await queryClient.invalidateQueries({
					queryKey: getProjectIssuesQueryKey(),
				});
			}
		},

		useUpdateComment: async (comment, params) => {
			await queryClient.invalidateQueries({
				queryKey: getCommentQueryKey(params.id),
			});
			// TODO
			// await queryClient.invalidateQueries({
			//   queryKey: getCommentsQueryKey(params.entityType, params.entityId),
			// });
		},
		useDeleteComment: async (comment, params) => {
			await queryClient.invalidateQueries({
				queryKey: getCommentQueryKey(params.id),
			});
			// TODO
			// await queryClient.invalidateQueries({
			//   queryKey: getCommentsQueryKey(params.entityType, params.entityId),
			// });
		},

		/// Architectural projects
		/// Storage
		// Files
		// Folders
		useCreateFolder: async (folder) => {
			await queryClient.invalidateQueries({
				queryKey: [{ url: '/api/storage' }],
			});
			await queryClient.invalidateQueries({
				queryKey: getFoldersQueryKey({
					parentId: folder.parentId || 0,
				}),
			});
			await queryClient.invalidateQueries({
				queryKey: [{ url: '/api/storage' }],
			});
			await queryClient.invalidateQueries({
				queryKey: getFoldersQueryKey({ parentId: folder.parentId || 0 }),
			});
			await queryClient.invalidateQueries({
				queryKey: getFolderQueryKey(folder.parentId || 0),
			});
			await queryClient.invalidateQueries({
				queryKey: getFolderQueryKey(folder.parentId || 0),
			});
		},
		useUpdateFolder: async (folder) => {
			await queryClient.invalidateQueries({
				queryKey: [{ url: '/api/storage' }],
			});
			await queryClient.invalidateQueries({
				queryKey: getFoldersQueryKey({ parentId: folder.parentId || 0 }),
			});
			await queryClient.invalidateQueries({
				queryKey: getFoldersQueryKey({ parentId: folder.id || 0 }),
			});
			await queryClient.invalidateQueries({
				queryKey: getFolderQueryKey(folder.id || 0),
			});
			await queryClient.invalidateQueries({
				queryKey: getFolderQueryKey(folder.parentId || 0),
			});
		},
		useUpdateFolders: async (folders) => {
			await queryClient.invalidateQueries({
				queryKey: [{ url: '/api/storage' }],
			});
			for (const folder of folders) {
				await queryClient.invalidateQueries({
					queryKey: getFoldersQueryKey({ parentId: folder.parentId || 0 }),
				});
				await queryClient.invalidateQueries({
					queryKey: getFoldersQueryKey({ parentId: folder.id || 0 }),
				});
				await queryClient.invalidateQueries({
					queryKey: getFolderQueryKey(folder.id || 0),
				});
				await queryClient.invalidateQueries({
					queryKey: getFolderQueryKey(folder.parentId || 0),
				});
			}
		},
		useCopyFolder: async (folder) => {
			await queryClient.invalidateQueries({
				queryKey: [{ url: '/api/storage' }],
			});
			await queryClient.invalidateQueries({
				queryKey: getFoldersQueryKey({ parentId: folder.parentId || 0 }),
			});
			await queryClient.invalidateQueries({
				queryKey: getFolderQueryKey(folder.parentId || 0),
			});
		},
		useDeleteFolder: async (folder, params) => {
			await queryClient.invalidateQueries({
				queryKey: getStorageItemsQueryKey({
					folderId: folder.parentId || 0,
				}),
			});
			await queryClient.invalidateQueries({
				queryKey: getFoldersQueryKey({ parentId: folder.parentId || 0 }),
			});
			await queryClient.invalidateQueries({
				queryKey: getFolderQueryKey(folder.parentId || 0),
			});
			await queryClient.invalidateQueries({
				queryKey: getFoldersQueryKey({ parentId: params.id }),
			});
			await queryClient.invalidateQueries({
				queryKey: getFolderQueryKey(params.id),
			});
		},
		useDeleteFolders: async (folders, params) => {
			await queryClient.invalidateQueries({
				queryKey: [{ url: '/api/storage' }],
			});
			for (const folder of folders) {
				await queryClient.invalidateQueries({
					queryKey: getStorageItemsQueryKey({
						folderId: folder.parentId || 0,
					}),
				});
				await queryClient.invalidateQueries({
					queryKey: getFoldersQueryKey({ parentId: folder.parentId || 0 }),
				});
				await queryClient.invalidateQueries({
					queryKey: getFolderQueryKey(folder.parentId || 0),
				});
				await queryClient.invalidateQueries({
					queryKey: getFoldersQueryKey({ parentId: folder.id }),
				});
				await queryClient.invalidateQueries({
					queryKey: getFolderQueryKey(folder.id),
				});
			}
		},

		// Storage
		// Storage Objects
		/// Supply
		// Resource acceptance
		// useCreateResourceAcceptance: async () => {
		// 	await queryClient.invalidateQueries({
		// 		queryKey: getResourceAcceptancesQueryKey(),
		// 	});
		// },
		// useUpdateResourceAcceptance: async (resource) => {
		// 	await queryClient.invalidateQueries({
		// 		queryKey: getResourceAcceptancesQueryKey(),
		// 	});
		// 	await queryClient.invalidateQueries({
		// 		queryKey: getResourceOrdersOptionsQueryKey(),
		// 	});
		// 	await queryClient.invalidateQueries({
		// 		queryKey: getResourceRequestsQueryKey(),
		// 	});
		// 	await queryClient.invalidateQueries({
		// 		queryKey: getResourceAcceptanceQueryKey(resource.id),
		// 	});
		// },
		// Resource Orders
		// Resource Requests
		/// Tasks
		// Tasks
		useCreateTask: async (task) => {
			await queryClient.invalidateQueries({
				queryKey: getTasksQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getTasksOptionsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getAuditTrailsQueryKey({
					entityId: task.id,
					entityType: AuditableEntity.Task,
				}),
			});
		},
		useUpdateTask: async (_, params) => {
			await invalidateTask(params.id);
			await queryClient.invalidateQueries({
				queryKey: getAuditTrailsQueryKey({
					entityId: params.id,
					entityType: AuditableEntity.Task,
				}),
			});
		},
		useDeleteTask: async (_, params) => {
			await invalidateTask(params.id);
		},
		useDelegateTask: async (_, params) => {
			await invalidateTask(params.id);
			await queryClient.invalidateQueries({
				queryKey: getAuditTrailsQueryKey({
					entityId: params.id,
					entityType: AuditableEntity.Task,
				}),
			});
		},
		useReorderTasks: async () => {
			// await queryClient.invalidateQueries({
			// 	queryKey: getTasksQueryKey(),
			// });
			// for (const task of params.data.data) {
			// 	await queryClient.invalidateQueries({
			// 		queryKey: getAuditTrailsQueryKey(
			// 			PathAuditableEntity.tasks,
			// 			task.taskId,
			// 		),
			// 	});
			// }
		},
		useUpdateTasks: async (tasks) => {
			await queryClient.invalidateQueries({
				queryKey: getTasksQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getTasksOptionsQueryKey(),
			});
			for (const task of tasks) {
				await queryClient.invalidateQueries({
					queryKey: getAuditTrailsQueryKey({
						entityId: task.id,
						entityType: AuditableEntity.Task,
					}),
				});
			}
		},
		useUpdateTaskMembers: async (tasks) => {
			await queryClient.invalidateQueries({
				queryKey: getTasksQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getTasksOptionsQueryKey(),
			});
			for (const task of tasks) {
				await queryClient.invalidateQueries({
					queryKey: getAuditTrailsQueryKey({
						entityId: task.taskId,
						entityType: AuditableEntity.Task,
					}),
				});
			}
		},
		useRejectTask: async (_, params) => {
			await invalidateTask(params.id);

			await queryClient.invalidateQueries({
				queryKey: getAuditTrailsQueryKey({
					entityId: params.id,
					entityType: AuditableEntity.Task,
				}),
			});
		},
		useDeleteTasks: async () => {
			await queryClient.invalidateQueries({
				queryKey: getTasksQueryKey(),
			});
		},
		// Task Label
		useSetLabelsOnTask: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getTaskLabelsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getLabelsOnTaskQueryKey(params.taskId),
			});
			await queryClient.invalidateQueries({
				queryKey: getTaskQueryKey(params.taskId),
			});
		},
		useCreateTaskLabel: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getTaskLabelsQueryKey(),
			});
		},
		useUpdateTaskLabel: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getTaskLabelsQueryKey(),
			});
		},
		useDeleteTaskLabel: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getTaskLabelsQueryKey(),
			});
		},
		useDeleteLabelOnTask: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getTaskLabelsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getLabelsOnTaskQueryKey(params.taskId),
			});
		},

		// Project Label
		useSetLabelsOnProject: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectLabelsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getLabelsOnProjectQueryKey(params.projectId),
			});
			await queryClient.invalidateQueries({
				queryKey: getProjectQueryKey(params.projectId),
			});
		},
		useSetLabelsOnArchitecturalProject: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectLabelsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getArchitecturalProjectQueryKey(params.projectId),
			});
			await queryClient.invalidateQueries({
				queryKey: getLabelsOnArchitecturalProjectQueryKey(params.projectId),
			});
		},
		useCreateProjectLabel: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectLabelsQueryKey(),
			});
		},
		useDeleteLabelOnArchitecturalProject: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectLabelsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getArchitecturalProjectQueryKey(params.projectId),
			});
			await queryClient.invalidateQueries({
				queryKey: getLabelsOnArchitecturalProjectQueryKey(params.projectId),
			});
		},
		useUpdateProjectLabel: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectLabelsQueryKey(),
			});
		},
		useDeleteProjectLabel: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectLabelsQueryKey(),
			});
		},

		useDeleteLabelOnProject: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectLabelsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getProjectQueryKey(params.projectId),
			});
			await queryClient.invalidateQueries({
				queryKey: getLabelsOnProjectQueryKey(params.projectId),
			});
		},
		// Task Checklists
		useCreateTaskChecklist: async (_, params) => {
			await invalidateTask(params.id);
			await queryClient.invalidateQueries({
				queryKey: getAuditTrailsQueryKey({
					entityId: params.id,
					entityType: AuditableEntity.Task,
				}),
			});
		},
		useUpdateTaskChecklist: async (checklist) => {
			await invalidateTask(checklist.taskId);
			await queryClient.invalidateQueries({
				queryKey: getAuditTrailsQueryKey({
					entityId: checklist.taskId,
					entityType: AuditableEntity.Task,
				}),
			});
		},
		useDeleteTaskChecklist: async (checklist) => {
			await invalidateTask(checklist.taskId);
			await queryClient.invalidateQueries({
				queryKey: getAuditTrailsQueryKey({
					entityId: checklist.taskId,
					entityType: AuditableEntity.Task,
				}),
			});
		},
		// Task Checklist Items
		useCreateChecklistItem: async (checklistItem) => {
			await invalidateTask(checklistItem.taskId);
			await queryClient.invalidateQueries({
				queryKey: getAuditTrailsQueryKey({
					entityId: checklistItem.taskId,
					entityType: AuditableEntity.Task,
				}),
			});
		},
		useUpdateChecklistItem: async (checklistItem) => {
			await invalidateTask(checklistItem.taskId);
			await queryClient.invalidateQueries({
				queryKey: getAuditTrailsQueryKey({
					entityId: checklistItem.taskId,
					entityType: AuditableEntity.Task,
				}),
			});
		},
		useDeleteChecklistItem: async (checklistItem) => {
			await invalidateTask(checklistItem.taskId);
			await queryClient.invalidateQueries({
				queryKey: getAuditTrailsQueryKey({
					entityId: checklistItem.taskId,
					entityType: AuditableEntity.Task,
				}),
			});
		},
		// Task Entities
		useCreateTaskEntity: async (taskEntity) => {
			await invalidateTask(taskEntity.taskId);
			await queryClient.invalidateQueries({
				queryKey: getTaskEntitiesQueryKey(taskEntity.taskId),
			});
			if (taskEntity.entityType === TaskableEntity.Project) {
				await queryClient.invalidateQueries({
					queryKey: getProjectsQueryKey({ taskId: taskEntity.taskId }),
				});
			}
			if (taskEntity.entityType === TaskableEntity.Contact) {
				await queryClient.invalidateQueries({
					queryKey: getContactsOptionsQueryKey({
						excludeWithTaskId: taskEntity.taskId,
					}),
				});
			}
			if (taskEntity.entityType === TaskableEntity.ArchitecturalProject) {
				await queryClient.invalidateQueries({
					queryKey: getArchitecturalProjectsQueryKey(),
				});
			}
			await queryClient.invalidateQueries({
				queryKey: getAuditTrailsQueryKey({
					entityId: taskEntity.taskId,
					entityType: AuditableEntity.Task,
				}),
			});
		},
		useDeleteTaskEntity: async (taskEntity, vars) => {
			await invalidateTask(vars.taskId);
			await queryClient.invalidateQueries({
				queryKey: getTaskEntitiesQueryKey(vars.taskId),
			});
			if (vars.entityType === TaskableEntity.Project) {
				await queryClient.invalidateQueries({
					queryKey: getProjectsQueryKey({ taskId: vars.taskId }),
				});
			}
			if (vars.entityType === TaskableEntity.Contact) {
				await queryClient.invalidateQueries({
					queryKey: getContactsOptionsQueryKey({
						excludeWithTaskId: vars.taskId,
					}),
				});
			}
			if (vars.entityType === TaskableEntity.ArchitecturalProject) {
				await queryClient.invalidateQueries({
					queryKey: getArchitecturalProjectsQueryKey(),
				});
			}
			await queryClient.invalidateQueries({
				queryKey: getAuditTrailsQueryKey({
					entityId: vars.taskId,
					entityType: AuditableEntity.Task,
				}),
			});
		},
		// Task Members
		useCreateTaskMember: async (_, params) => {
			await invalidateTask(params.taskId);
			await queryClient.invalidateQueries({
				queryKey: getAuditTrailsQueryKey({
					entityId: params.taskId,
					entityType: AuditableEntity.Task,
				}),
			});
		},
		useUpdateTaskMember: async (_, params) => {
			await invalidateTask(params.taskId);
			await queryClient.invalidateQueries({
				queryKey: getAuditTrailsQueryKey({
					entityId: params.taskId,
					entityType: AuditableEntity.Task,
				}),
			});
		},
		useDeleteTaskMember: async (_, params) => {
			await invalidateTask(params.taskId);
			await queryClient.invalidateQueries({
				queryKey: getAuditTrailsQueryKey({
					entityId: params.taskId,
					entityType: AuditableEntity.Task,
				}),
			});
		},
		/// Architectural Projects
		useCreateArchitecturalProject: async (architecturalProject) => {
			await queryClient.invalidateQueries({
				queryKey: getArchitecturalProjectsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getArchitecturalProjectOptionsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getAuditTrailsQueryKey({
					entityId: architecturalProject.id,
					entityType: AuditableEntity.ArchitecturalProject,
				}),
			});
		},
		useUpdateArchitecturalProject: async (architecturalProject, params) => {
			await queryClient.invalidateQueries({
				queryKey: getArchitecturalProjectsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getArchitecturalProjectQueryKey(params.id),
			});
			await queryClient.invalidateQueries({
				queryKey: getArchitecturalProjectOptionsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getAuditTrailsQueryKey({
					entityId: params.id,
					entityType: AuditableEntity.ArchitecturalProject,
				}),
			});
		},
		useDeleteArchitecturalProject: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getArchitecturalProjectsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getArchitecturalProjectQueryKey(params.id),
			});
			await queryClient.invalidateQueries({
				queryKey: getArchitecturalProjectOptionsQueryKey(),
			});
		},
		// Architectural Project Members
		useCreateArchitecturalProjectMember: async (member) => {
			await queryClient.invalidateQueries({
				queryKey: getArchitecturalProjectMembersQueryKey(
					member.architecturalProjectId,
				),
			});
			await queryClient.invalidateQueries({
				queryKey: getContactsOptionsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getUsersQueryKey(),
			});
		},
		useUpdateArchitecturalProjectMember: async (member) => {
			await queryClient.invalidateQueries({
				queryKey: getArchitecturalProjectMembersQueryKey(
					member.architecturalProjectId,
				),
			});
			await queryClient.invalidateQueries({
				queryKey: getArchitecturalProjectMemberQueryKey(
					member.architecturalProjectId,
					member.userId,
				),
			});
			await queryClient.invalidateQueries({
				queryKey: getUsersQueryKey(),
			});
		},
		useDeleteArchitecturalProjectMember: async (_, variables) => {
			await queryClient.invalidateQueries({
				queryKey: getArchitecturalProjectMembersQueryKey(variables.projectId),
			});
			await queryClient.invalidateQueries({
				queryKey: getUsersQueryKey({
					excludeWithProjectId: variables.projectId,
				}),
			});
			await queryClient.invalidateQueries({
				queryKey: getArchitecturalProjectMemberQueryKey(
					variables.projectId,
					variables.userId,
				),
			});
		},
		/// Users
		useCreateUser: async () => {
			await queryClient.invalidateQueries({
				queryKey: getUsersOptionsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getContactsOptionsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getUsersQueryKey(),
			});
		},
		useUpdateUser: async (user, params) => {
			if (user.contactId) {
				await queryClient.invalidateQueries({
					queryKey: getContactQueryKey(user.contactId),
				});
			}
			await queryClient.invalidateQueries({
				queryKey: getCurrentSessionQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getUsersOptionsQueryKey(),
			});

			await queryClient.invalidateQueries({
				queryKey: getUsersQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getUserQueryKey(params.id),
			});
			await queryClient.invalidateQueries({
				queryKey: ['/api/users'],
			});
		},
		useDeleteUser: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getUsersOptionsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getUsersQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getUserQueryKey(params.id),
			});
		},

		// Plan Payments
		useCreatePlanPayment: async () => {
			await queryClient.invalidateQueries({
				queryKey: getPlanPaymentsQueryKey(),
			});
		},
		useCreatePlanPayments: async () => {
			await queryClient.invalidateQueries({
				queryKey: getPlanPaymentsQueryKey(),
			});
		},
		useSplitPlanPayment: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getPlanPaymentQueryKey(params.id),
			});
			await queryClient.invalidateQueries({
				queryKey: getPlanPaymentsQueryKey(),
			});
		},
		useUpdatePlanPayment: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getPlanPaymentQueryKey(params.id),
			});
			await queryClient.invalidateQueries({
				queryKey: getPlanPaymentsQueryKey(),
			});
		},
		useDeletePlanPayment: async (planPayment, params) => {
			await queryClient.invalidateQueries({
				queryKey: getPlanPaymentQueryKey(params.id),
			});
			await queryClient.invalidateQueries({
				queryKey: getPlanPaymentsQueryKey(),
			});
			if (planPayment.projectAgreementId) {
				await queryClient.invalidateQueries({
					queryKey: getProjectAgreementQueryKey(planPayment.projectAgreementId),
				});
			}
		},
		// Payment Stage
		useCreatePaymentStage: async () => {
			await queryClient.invalidateQueries({
				queryKey: getPaymentStagesQueryKey(),
			});
		},
		useCreatePaymentStages: async () => {
			await queryClient.invalidateQueries({
				queryKey: getPaymentStagesQueryKey(),
			});
		},
		// useSplitPaymentStage: async (_, params) => {
		// 	await queryClient.invalidateQueries({
		// 		queryKey: getPaymentStageQueryKey(params.id),
		// 	});
		// 	await queryClient.invalidateQueries({
		// 		queryKey: getPaymentStagesQueryKey(),
		// 	});
		// },
		useUpdatePaymentStage: async (_, params) => {
			await queryClient.invalidateQueries({
				queryKey: getPaymentStageQueryKey(params.id),
			});
			await queryClient.invalidateQueries({
				queryKey: getPaymentStagesQueryKey(),
			});
		},
		useDeletePaymentStage: async (paymentStage, params) => {
			await queryClient.invalidateQueries({
				queryKey: getPaymentStageQueryKey(params.id),
			});
			await queryClient.invalidateQueries({
				queryKey: getPaymentStagesQueryKey(),
			});
		},
		// Cash Flow
		useCreateCashFlow: async (data) => {
			await queryClient.invalidateQueries({
				queryKey: getPlanPaymentsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getTransactionsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getCashFlowsQueryKey(),
			});
		},
		useUpdateCashFlow: async (data) => {
			await queryClient.invalidateQueries({
				queryKey: getTransactionsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getCashFlowsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getCashFlowQueryKey(data.id),
			});
			if (data.transactionId) {
				await queryClient.invalidateQueries({
					queryKey: getTransactionQueryKey(data.transactionId),
				});
			}
		},
		useDeleteCashFlow: async (data) => {
			await queryClient.invalidateQueries({
				queryKey: getPlanPaymentsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getTransactionsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getCashFlowsQueryKey(),
			});
		},

		// Transaction on Payment Stage
		// useCreateTransactionOnPlanPayment: async (data) => {
		// 	await queryClient.invalidateQueries({
		// 		queryKey: getTransactionOnPlanPaymentsQueryKey(data.stageId),
		// 	});
		// },

		/// Documents
		useCreateConfigurationDocumentTemplate: async () => {
			await queryClient.invalidateQueries({
				queryKey: getConfigurationDocumentTemplatesQueryKey(),
			});
		},
		/// Project Specification Lines
		useCreateProjectSpecificationLines: async (data, variables) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectSpecificationLinesQueryKey(variables.projectId),
			});
			await queryClient.invalidateQueries({
				queryKey: getProjectSpecificationSectionsQueryKey(variables.projectId),
			});
		},
		useHandleProjectSpecificationLines: async (data, variables) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectSpecificationLinesQueryKey(variables.projectId),
			});
			await queryClient.invalidateQueries({
				queryKey: getProjectSpecificationSectionsQueryKey(variables.projectId),
			});
		},
		// useReorderProjectSpecificationLines:async(_,variables)=>{
		// 	await queryClient.invalidateQueries({
		// 		queryKey: getProjectSpecificationSectionsQueryKey(variables.projectId),
		// 	});
		// 	await queryClient.invalidateQueries({
		// 		queryKey: getProjectSpecificationLinesQueryKey(variables.projectId),
		// 	});
		// },
		/// Project Specification Sections
		useCreateProjectSpecificationSection: async (_, variables) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectSpecificationSectionsQueryKey(variables.projectId),
			});
			await queryClient.invalidateQueries({
				queryKey: getProjectSpecificationLinesQueryKey(variables.projectId),
			});
		},
		useHandleProjectSpecificationSections: async (data, variables) => {
			await queryClient.invalidateQueries({
				queryKey: getProjectSpecificationSectionsQueryKey(variables.projectId),
			});
			await queryClient.invalidateQueries({
				queryKey: getProjectSpecificationLinesQueryKey(variables.projectId),
			});
		},
		/// Settings
		useSetSettingValue: async (data) => {
			await queryClient.invalidateQueries({
				queryKey: getSettingsQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getSettingQueryKey(ConfigurationKey.PortalTitle),
			});
		},
		/// Services
		useCreateService: async (data) => {
			await queryClient.invalidateQueries({
				queryKey: getServicesQueryKey(),
			});
		},
		useUpdateService: async (data) => {
			await queryClient.invalidateQueries({
				queryKey: getServicesQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getServiceQueryKey(data.id),
			});
		},
		useDeleteService: async (data) => {
			await queryClient.invalidateQueries({
				queryKey: getServicesQueryKey(),
			});
			await queryClient.invalidateQueries({
				queryKey: getServiceQueryKey(data.id),
			});
		},
	};

	async function invalidateTask(taskId?: number) {
		if (taskId) {
			await queryClient.invalidateQueries({
				queryKey: getTaskQueryKey(taskId),
			});
		}
		await queryClient.invalidateQueries({
			queryKey: getTasksQueryKey(),
		});
		await queryClient.invalidateQueries({
			queryKey: getTasksOptionsQueryKey(),
		});
	}

	return invalidations[mutationName];
};

export const useInvalidationForMutation = <
	T extends keyof Invalidations = keyof Invalidations,
>(
	mutationName: T,
) => {
	const queryClient = useQueryClient();

	return getInvalidationForMutation({ mutationName, queryClient });
};
