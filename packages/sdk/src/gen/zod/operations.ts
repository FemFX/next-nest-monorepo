import { healthQueryResponseSchema } from './app/healthSchema';
import {
	createArchitecturalProjectMemberMutationRequestSchema,
	createArchitecturalProjectMemberMutationResponseSchema,
	createArchitecturalProjectMemberPathParamsSchema,
} from './architecturalProjectMembers/createArchitecturalProjectMemberSchema';
import {
	deleteArchitecturalProjectMemberMutationResponseSchema,
	deleteArchitecturalProjectMemberPathParamsSchema,
} from './architecturalProjectMembers/deleteArchitecturalProjectMemberSchema';
import {
	getArchitecturalProjectMemberPathParamsSchema,
	getArchitecturalProjectMemberQueryResponseSchema,
} from './architecturalProjectMembers/getArchitecturalProjectMemberSchema';
import {
	getArchitecturalProjectMembersPathParamsSchema,
	getArchitecturalProjectMembersQueryResponseSchema,
} from './architecturalProjectMembers/getArchitecturalProjectMembersSchema';
import {
	updateArchitecturalProjectMemberMutationRequestSchema,
	updateArchitecturalProjectMemberMutationResponseSchema,
	updateArchitecturalProjectMemberPathParamsSchema,
} from './architecturalProjectMembers/updateArchitecturalProjectMemberSchema';
import {
	createArchitecturalProjectMutationRequestSchema,
	createArchitecturalProjectMutationResponseSchema,
} from './architecturalProjects/createArchitecturalProjectSchema';
import {
	deleteArchitecturalProjectMutationResponseSchema,
	deleteArchitecturalProjectPathParamsSchema,
} from './architecturalProjects/deleteArchitecturalProjectSchema';
import {
	deleteLabelOnArchitecturalProjectMutationResponseSchema,
	deleteLabelOnArchitecturalProjectPathParamsSchema,
} from './architecturalProjects/deleteLabelOnArchitecturalProjectSchema';
import {
	generateArchitecturalProjectContractMutationResponseSchema,
	generateArchitecturalProjectContractPathParamsSchema,
} from './architecturalProjects/generateArchitecturalProjectContractSchema';
import {
	getArchitecturalProjectOptionsQueryParamsSchema,
	getArchitecturalProjectOptionsQueryResponseSchema,
} from './architecturalProjects/getArchitecturalProjectOptionsSchema';
import {
	getArchitecturalProjectPathParamsSchema,
	getArchitecturalProjectQueryResponseSchema,
} from './architecturalProjects/getArchitecturalProjectSchema';
import {
	getArchitecturalProjectsQueryParamsSchema,
	getArchitecturalProjectsQueryResponseSchema,
} from './architecturalProjects/getArchitecturalProjectsSchema';
import {
	getLabelsOnArchitecturalProjectPathParamsSchema,
	getLabelsOnArchitecturalProjectQueryResponseSchema,
} from './architecturalProjects/getLabelsOnArchitecturalProjectSchema';
import {
	linkArchitecturalProjectMutationRequestSchema,
	linkArchitecturalProjectMutationResponseSchema,
	linkArchitecturalProjectPathParamsSchema,
} from './architecturalProjects/linkArchitecturalProjectSchema';
import {
	reorderArchitecturalProjectsMutationRequestSchema,
	reorderArchitecturalProjectsMutationResponseSchema,
} from './architecturalProjects/reorderArchitecturalProjectsSchema';
import {
	setLabelsOnArchitecturalProjectMutationRequestSchema,
	setLabelsOnArchitecturalProjectMutationResponseSchema,
	setLabelsOnArchitecturalProjectPathParamsSchema,
} from './architecturalProjects/setLabelsOnArchitecturalProjectSchema';
import {
	unlinkArchitecturalProjectMutationRequestSchema,
	unlinkArchitecturalProjectMutationResponseSchema,
	unlinkArchitecturalProjectPathParamsSchema,
} from './architecturalProjects/unlinkArchitecturalProjectSchema';
import {
	updateArchitecturalProjectMutationRequestSchema,
	updateArchitecturalProjectMutationResponseSchema,
	updateArchitecturalProjectPathParamsSchema,
} from './architecturalProjects/updateArchitecturalProjectSchema';
import {
	createAttachmentMutationRequestSchema,
	createAttachmentMutationResponseSchema,
} from './attachments/createAttachmentSchema';
import {
	createAttachmentsMutationRequestSchema,
	createAttachmentsMutationResponseSchema,
} from './attachments/createAttachmentsSchema';
import {
	deleteAttachmentMutationResponseSchema,
	deleteAttachmentPathParamsSchema,
} from './attachments/deleteAttachmentSchema';
import {
	downloadAttachmentsAsZipQueryParamsSchema,
	downloadAttachmentsAsZipQueryResponseSchema,
} from './attachments/downloadAttachmentsAsZipSchema';
import {
	getAttachmentPathParamsSchema,
	getAttachmentQueryResponseSchema,
} from './attachments/getAttachmentSchema';
import {
	getAttachmentsQueryParamsSchema,
	getAttachmentsQueryResponseSchema,
} from './attachments/getAttachmentsSchema';
import {
	updateAttachmentMutationRequestSchema,
	updateAttachmentMutationResponseSchema,
	updateAttachmentPathParamsSchema,
} from './attachments/updateAttachmentSchema';
import {
	getAuditTrailsQueryParamsSchema,
	getAuditTrailsQueryResponseSchema,
} from './auditTrails/getAuditTrailsSchema';
import {
	signInMutationRequestSchema,
	signInMutationResponseSchema,
} from './auth/signInSchema';
import { signOutMutationResponseSchema } from './auth/signOutSchema';
import {
	createCashFlowMutationRequestSchema,
	createCashFlowMutationResponseSchema,
} from './cashFlows/createCashFlowSchema';
import {
	deleteCashFlowMutationResponseSchema,
	deleteCashFlowPathParamsSchema,
} from './cashFlows/deleteCashFlowSchema';
import {
	getCashFlowPathParamsSchema,
	getCashFlowQueryResponseSchema,
} from './cashFlows/getCashFlowSchema';
import {
	getCashFlowsQueryParamsSchema,
	getCashFlowsQueryResponseSchema,
} from './cashFlows/getCashFlowsSchema';
import {
	updateCashFlowMutationRequestSchema,
	updateCashFlowMutationResponseSchema,
	updateCashFlowPathParamsSchema,
} from './cashFlows/updateCashFlowSchema';
import {
	updateCashFlowsMutationRequestSchema,
	updateCashFlowsMutationResponseSchema,
} from './cashFlows/updateCashFlowsSchema';
import {
	createCommentMutationRequestSchema,
	createCommentMutationResponseSchema,
} from './comments/createCommentSchema';
import {
	deleteCommentMutationResponseSchema,
	deleteCommentPathParamsSchema,
} from './comments/deleteCommentSchema';
import {
	getCommentPathParamsSchema,
	getCommentQueryResponseSchema,
} from './comments/getCommentSchema';
import {
	getCommentsQueryParamsSchema,
	getCommentsQueryResponseSchema,
} from './comments/getCommentsSchema';
import {
	updateCommentMutationRequestSchema,
	updateCommentMutationResponseSchema,
	updateCommentPathParamsSchema,
} from './comments/updateCommentSchema';
import {
	createContactSocialNetworkMutationRequestSchema,
	createContactSocialNetworkMutationResponseSchema,
	createContactSocialNetworkPathParamsSchema,
} from './contactSocialNetworks/createContactSocialNetworkSchema';
import {
	deleteContactSocialNetworkMutationResponseSchema,
	deleteContactSocialNetworkPathParamsSchema,
} from './contactSocialNetworks/deleteContactSocialNetworkSchema';
import {
	getContactSocialNetworkPathParamsSchema,
	getContactSocialNetworkQueryResponseSchema,
} from './contactSocialNetworks/getContactSocialNetworkSchema';
import {
	getContactSocialNetworksPathParamsSchema,
	getContactSocialNetworksQueryResponseSchema,
} from './contactSocialNetworks/getContactSocialNetworksSchema';
import {
	updateContactSocialNetworkMutationRequestSchema,
	updateContactSocialNetworkMutationResponseSchema,
	updateContactSocialNetworkPathParamsSchema,
} from './contactSocialNetworks/updateContactSocialNetworkSchema';
import {
	createContactMutationRequestSchema,
	createContactMutationResponseSchema,
} from './contacts/createContactSchema';
import {
	deleteContactMutationResponseSchema,
	deleteContactPathParamsSchema,
} from './contacts/deleteContactSchema';
import {
	getContactPathParamsSchema,
	getContactQueryResponseSchema,
} from './contacts/getContactSchema';
import {
	getContactsOptionsQueryParamsSchema,
	getContactsOptionsQueryResponseSchema,
} from './contacts/getContactsOptionsSchema';
import { getContactsQueryResponseSchema } from './contacts/getContactsSchema';
import {
	updateContactMutationRequestSchema,
	updateContactMutationResponseSchema,
	updateContactPathParamsSchema,
} from './contacts/updateContactSchema';
import {
	createCounterpartyMutationRequestSchema,
	createCounterpartyMutationResponseSchema,
} from './counterparties/createCounterpartySchema';
import {
	deleteCounterpartyMutationResponseSchema,
	deleteCounterpartyPathParamsSchema,
} from './counterparties/deleteCounterpartySchema';
import {
	getCounterpartiesQueryParamsSchema,
	getCounterpartiesQueryResponseSchema,
} from './counterparties/getCounterpartiesSchema';
import {
	getCounterpartyOptionsQueryParamsSchema,
	getCounterpartyOptionsQueryResponseSchema,
} from './counterparties/getCounterpartyOptionsSchema';
import {
	getCounterpartyPathParamsSchema,
	getCounterpartyQueryResponseSchema,
} from './counterparties/getCounterpartySchema';
import {
	updateCounterpartyMutationRequestSchema,
	updateCounterpartyMutationResponseSchema,
	updateCounterpartyPathParamsSchema,
} from './counterparties/updateCounterpartySchema';
import {
	createCounterpartyContactMutationRequestSchema,
	createCounterpartyContactMutationResponseSchema,
	createCounterpartyContactPathParamsSchema,
} from './counterpartyContacts/createCounterpartyContactSchema';
import {
	deleteCounterpartyContactMutationResponseSchema,
	deleteCounterpartyContactPathParamsSchema,
} from './counterpartyContacts/deleteCounterpartyContactSchema';
import {
	getCounterpartyContactPathParamsSchema,
	getCounterpartyContactQueryResponseSchema,
} from './counterpartyContacts/getCounterpartyContactSchema';
import {
	getCounterpartyContactsPathParamsSchema,
	getCounterpartyContactsQueryResponseSchema,
} from './counterpartyContacts/getCounterpartyContactsSchema';
import {
	updateCounterpartyContactMutationRequestSchema,
	updateCounterpartyContactMutationResponseSchema,
	updateCounterpartyContactPathParamsSchema,
} from './counterpartyContacts/updateCounterpartyContactSchema';
import {
	createConfigurationDocumentTemplateMutationRequestSchema,
	createConfigurationDocumentTemplateMutationResponseSchema,
} from './documentTemplates/createConfigurationDocumentTemplateSchema';
import {
	deleteConfigurationDocumentTemplateMutationResponseSchema,
	deleteConfigurationDocumentTemplatePathParamsSchema,
} from './documentTemplates/deleteConfigurationDocumentTemplateSchema';
import {
	getConfigurationDocumentTemplatePathParamsSchema,
	getConfigurationDocumentTemplateQueryResponseSchema,
} from './documentTemplates/getConfigurationDocumentTemplateSchema';
import { getConfigurationDocumentTemplatesQueryResponseSchema } from './documentTemplates/getConfigurationDocumentTemplatesSchema';
import {
	updateConfigurationDocumentTemplateMutationRequestSchema,
	updateConfigurationDocumentTemplateMutationResponseSchema,
	updateConfigurationDocumentTemplatePathParamsSchema,
} from './documentTemplates/updateConfigurationDocumentTemplateSchema';
import {
	copyFileMutationRequestSchema,
	copyFileMutationResponseSchema,
	copyFilePathParamsSchema,
} from './files/copyFileSchema';
import {
	createFileMutationRequestSchema,
	createFileMutationResponseSchema,
} from './files/createFileSchema';
import {
	createFileVersionMutationRequestSchema,
	createFileVersionMutationResponseSchema,
	createFileVersionPathParamsSchema,
} from './files/createFileVersionSchema';
import {
	createFilesMutationRequestSchema,
	createFilesMutationResponseSchema,
} from './files/createFilesSchema';
import {
	deleteFileMutationResponseSchema,
	deleteFilePathParamsSchema,
} from './files/deleteFileSchema';
import {
	deleteFilesMutationRequestSchema,
	deleteFilesMutationResponseSchema,
} from './files/deleteFilesSchema';
import {
	getFilePathParamsSchema,
	getFileQueryResponseSchema,
} from './files/getFileSchema';
import {
	getFilesQueryParamsSchema,
	getFilesQueryResponseSchema,
} from './files/getFilesSchema';
import {
	updateFileMutationRequestSchema,
	updateFileMutationResponseSchema,
	updateFilePathParamsSchema,
} from './files/updateFileSchema';
import {
	updateFilesMutationRequestSchema,
	updateFilesMutationResponseSchema,
} from './files/updateFilesSchema';
import { getBalanceQueryResponseSchema } from './finances/getBalanceSchema';
import {
	getCashFlowReportQueryParamsSchema,
	getCashFlowReportQueryResponseSchema,
} from './finances/getCashFlowReportSchema';
import {
	getIncomesQueryParamsSchema,
	getIncomesQueryResponseSchema,
} from './finances/getIncomesSchema';
import {
	getOutcomesQueryParamsSchema,
	getOutcomesQueryResponseSchema,
} from './finances/getOutcomesSchema';
import {
	getPnLReportByProjectPathParamsSchema,
	getPnLReportByProjectQueryResponseSchema,
} from './finances/getPnLReportByProjectSchema';
import {
	getPnLReportQueryParamsSchema,
	getPnLReportQueryResponseSchema,
} from './finances/getPnLReportSchema';
import {
	createFinancialAccountMutationRequestSchema,
	createFinancialAccountMutationResponseSchema,
} from './financialAccounts/createFinancialAccountSchema';
import {
	deleteFinancialAccountMutationResponseSchema,
	deleteFinancialAccountPathParamsSchema,
} from './financialAccounts/deleteFinancialAccountSchema';
import {
	getFinancialAccountPathParamsSchema,
	getFinancialAccountQueryResponseSchema,
} from './financialAccounts/getFinancialAccountSchema';
import {
	getFinancialAccountsOptionsQueryParamsSchema,
	getFinancialAccountsOptionsQueryResponseSchema,
} from './financialAccounts/getFinancialAccountsOptionsSchema';
import {
	getFinancialAccountsQueryParamsSchema,
	getFinancialAccountsQueryResponseSchema,
} from './financialAccounts/getFinancialAccountsSchema';
import {
	updateFinancialAccountMutationRequestSchema,
	updateFinancialAccountMutationResponseSchema,
	updateFinancialAccountPathParamsSchema,
} from './financialAccounts/updateFinancialAccountSchema';
import {
	createFinancialArticleMutationRequestSchema,
	createFinancialArticleMutationResponseSchema,
} from './financialArticles/createFinancialArticleSchema';
import {
	deleteFinancialArticleMutationResponseSchema,
	deleteFinancialArticlePathParamsSchema,
} from './financialArticles/deleteFinancialArticleSchema';
import {
	getFinancialArticlePathParamsSchema,
	getFinancialArticleQueryResponseSchema,
} from './financialArticles/getFinancialArticleSchema';
import {
	getFinancialArticlesOptionsQueryParamsSchema,
	getFinancialArticlesOptionsQueryResponseSchema,
} from './financialArticles/getFinancialArticlesOptionsSchema';
import {
	getFinancialArticlesQueryParamsSchema,
	getFinancialArticlesQueryResponseSchema,
} from './financialArticles/getFinancialArticlesSchema';
import {
	reorderFinancialArticlesMutationRequestSchema,
	reorderFinancialArticlesMutationResponseSchema,
} from './financialArticles/reorderFinancialArticlesSchema';
import {
	updateFinancialArticleMutationRequestSchema,
	updateFinancialArticleMutationResponseSchema,
	updateFinancialArticlePathParamsSchema,
} from './financialArticles/updateFinancialArticleSchema';
import {
	copyFolderMutationRequestSchema,
	copyFolderMutationResponseSchema,
	copyFolderPathParamsSchema,
} from './folders/copyFolderSchema';
import {
	createFolderMutationRequestSchema,
	createFolderMutationResponseSchema,
} from './folders/createFolderSchema';
import {
	deleteFolderMutationResponseSchema,
	deleteFolderPathParamsSchema,
} from './folders/deleteFolderSchema';
import {
	deleteFoldersMutationRequestSchema,
	deleteFoldersMutationResponseSchema,
} from './folders/deleteFoldersSchema';
import {
	generateFolderArchivePathParamsSchema,
	generateFolderArchiveQueryResponseSchema,
} from './folders/generateFolderArchiveSchema';
import {
	getFolderPathParamsSchema,
	getFolderQueryResponseSchema,
} from './folders/getFolderSchema';
import {
	getFoldersQueryParamsSchema,
	getFoldersQueryResponseSchema,
} from './folders/getFoldersSchema';
import {
	updateFolderMutationRequestSchema,
	updateFolderMutationResponseSchema,
	updateFolderPathParamsSchema,
} from './folders/updateFolderSchema';
import {
	updateFoldersMutationRequestSchema,
	updateFoldersMutationResponseSchema,
} from './folders/updateFoldersSchema';
import {
	createCompanyLegalEntityMutationRequestSchema,
	createCompanyLegalEntityMutationResponseSchema,
} from './legalEntities/createCompanyLegalEntitySchema';
import {
	deleteCompanyLegalEntityMutationResponseSchema,
	deleteCompanyLegalEntityPathParamsSchema,
} from './legalEntities/deleteCompanyLegalEntitySchema';
import { getCompanyLegalEntitiesQueryResponseSchema } from './legalEntities/getCompanyLegalEntitiesSchema';
import { getCompanyLegalEntityOptionsQueryResponseSchema } from './legalEntities/getCompanyLegalEntityOptionsSchema';
import {
	getCompanyLegalEntityPathParamsSchema,
	getCompanyLegalEntityQueryResponseSchema,
} from './legalEntities/getCompanyLegalEntitySchema';
import {
	updateCompanyLegalEntityMutationRequestSchema,
	updateCompanyLegalEntityMutationResponseSchema,
	updateCompanyLegalEntityPathParamsSchema,
} from './legalEntities/updateCompanyLegalEntitySchema';
import { archiveAllNotificationsMutationResponseSchema } from './notifications/archiveAllNotificationsSchema';
import {
	deleteNotificationMutationResponseSchema,
	deleteNotificationPathParamsSchema,
} from './notifications/deleteNotificationSchema';
import {
	getNotificationPathParamsSchema,
	getNotificationQueryResponseSchema,
} from './notifications/getNotificationSchema';
import { getNotificationsQueryResponseSchema } from './notifications/getNotificationsSchema';
import { hasUnreadNotificationsQueryResponseSchema } from './notifications/hasUnreadNotificationsSchema';
import {
	updateNotificationMutationRequestSchema,
	updateNotificationMutationResponseSchema,
	updateNotificationPathParamsSchema,
} from './notifications/updateNotificationSchema';
import {
	oAuthAuthorizePathParamsSchema,
	oAuthAuthorizeQueryResponseSchema,
} from './oauth/oAuthAuthorizeSchema';
import {
	oAuthCallbackPathParamsSchema,
	oAuthCallbackQueryParamsSchema,
	oAuthCallbackQueryResponseSchema,
} from './oauth/oAuthCallbackSchema';
import { getOAuthAccountsQueryResponseSchema } from './oauthAccounts/getOAuthAccountsSchema';
import {
	linkOAuthAccountCallbackPathParamsSchema,
	linkOAuthAccountCallbackQueryParamsSchema,
	linkOAuthAccountCallbackQueryResponseSchema,
} from './oauthAccounts/linkOAuthAccountCallbackSchema';
import {
	linkOAuthAccountPathParamsSchema,
	linkOAuthAccountQueryResponseSchema,
} from './oauthAccounts/linkOAuthAccountSchema';
import {
	unlinkOAuthAccountMutationResponseSchema,
	unlinkOAuthAccountPathParamsSchema,
} from './oauthAccounts/unlinkOAuthAccountSchema';
import {
	createPaymentStageMutationRequestSchema,
	createPaymentStageMutationResponseSchema,
} from './paymentStages/createPaymentStageSchema';
import {
	createPaymentStagesMutationRequestSchema,
	createPaymentStagesMutationResponseSchema,
} from './paymentStages/createPaymentStagesSchema';
import {
	deletePaymentStageMutationResponseSchema,
	deletePaymentStagePathParamsSchema,
} from './paymentStages/deletePaymentStageSchema';
import {
	getPaymentStagePathParamsSchema,
	getPaymentStageQueryResponseSchema,
} from './paymentStages/getPaymentStageSchema';
import {
	getPaymentStagesOptionsQueryParamsSchema,
	getPaymentStagesOptionsQueryResponseSchema,
} from './paymentStages/getPaymentStagesOptionsSchema';
import {
	getPaymentStagesQueryParamsSchema,
	getPaymentStagesQueryResponseSchema,
} from './paymentStages/getPaymentStagesSchema';
import {
	updatePaymentStageMutationRequestSchema,
	updatePaymentStageMutationResponseSchema,
	updatePaymentStagePathParamsSchema,
} from './paymentStages/updatePaymentStageSchema';
import {
	createPlanPaymentMutationRequestSchema,
	createPlanPaymentMutationResponseSchema,
} from './planPayments/createPlanPaymentSchema';
import {
	createPlanPaymentsMutationRequestSchema,
	createPlanPaymentsMutationResponseSchema,
} from './planPayments/createPlanPaymentsSchema';
import {
	deletePlanPaymentMutationResponseSchema,
	deletePlanPaymentPathParamsSchema,
} from './planPayments/deletePlanPaymentSchema';
import {
	getPlanPaymentPathParamsSchema,
	getPlanPaymentQueryResponseSchema,
} from './planPayments/getPlanPaymentSchema';
import {
	getPlanPaymentsOptionsQueryParamsSchema,
	getPlanPaymentsOptionsQueryResponseSchema,
} from './planPayments/getPlanPaymentsOptionsSchema';
import {
	getPlanPaymentsQueryParamsSchema,
	getPlanPaymentsQueryResponseSchema,
} from './planPayments/getPlanPaymentsSchema';
import {
	splitPlanPaymentMutationRequestSchema,
	splitPlanPaymentMutationResponseSchema,
	splitPlanPaymentPathParamsSchema,
} from './planPayments/splitPlanPaymentSchema';
import {
	updatePlanPaymentMutationRequestSchema,
	updatePlanPaymentMutationResponseSchema,
	updatePlanPaymentPathParamsSchema,
} from './planPayments/updatePlanPaymentSchema';
import {
	createProjectAgreementMutationRequestSchema,
	createProjectAgreementMutationResponseSchema,
	createProjectAgreementPathParamsSchema,
} from './projectAgreements/createProjectAgreementSchema';
import {
	deleteProjectAgreementMutationResponseSchema,
	deleteProjectAgreementPathParamsSchema,
} from './projectAgreements/deleteProjectAgreementSchema';
import {
	generateProjectAgreementDocumentMutationResponseSchema,
	generateProjectAgreementDocumentPathParamsSchema,
} from './projectAgreements/generateProjectAgreementDocumentSchema';
import {
	getProjectAgreementPathParamsSchema,
	getProjectAgreementQueryResponseSchema,
} from './projectAgreements/getProjectAgreementSchema';
import {
	getProjectAgreementsOptionsQueryParamsSchema,
	getProjectAgreementsOptionsQueryResponseSchema,
} from './projectAgreements/getProjectAgreementsOptionsSchema';
import {
	getProjectAgreementsPathParamsSchema,
	getProjectAgreementsQueryResponseSchema,
} from './projectAgreements/getProjectAgreementsSchema';
import {
	updateProjectAgreementMutationRequestSchema,
	updateProjectAgreementMutationResponseSchema,
	updateProjectAgreementPathParamsSchema,
} from './projectAgreements/updateProjectAgreementSchema';
import {
	createProjectAgreementOnSpecificationLineMutationRequestSchema,
	createProjectAgreementOnSpecificationLineMutationResponseSchema,
	createProjectAgreementOnSpecificationLinePathParamsSchema,
} from './projectAgreementsOnSpecificationLines/createProjectAgreementOnSpecificationLineSchema';
import {
	deleteProjectAgreementOnSpecificationLineMutationResponseSchema,
	deleteProjectAgreementOnSpecificationLinePathParamsSchema,
} from './projectAgreementsOnSpecificationLines/deleteProjectAgreementOnSpecificationLineSchema';
import {
	getProjectAgreementOnSpecificationLinePathParamsSchema,
	getProjectAgreementOnSpecificationLineQueryResponseSchema,
} from './projectAgreementsOnSpecificationLines/getProjectAgreementOnSpecificationLineSchema';
import {
	getProjectAgreementOnSpecificationLinesPathParamsSchema,
	getProjectAgreementOnSpecificationLinesQueryResponseSchema,
} from './projectAgreementsOnSpecificationLines/getProjectAgreementOnSpecificationLinesSchema';
import {
	updateProjectAgreementOnSpecificationLineMutationRequestSchema,
	updateProjectAgreementOnSpecificationLineMutationResponseSchema,
	updateProjectAgreementOnSpecificationLinePathParamsSchema,
} from './projectAgreementsOnSpecificationLines/updateProjectAgreementOnSpecificationLineSchema';
import {
	createProjectContactsMutationRequestSchema,
	createProjectContactsMutationResponseSchema,
	createProjectContactsPathParamsSchema,
} from './projectContacts/createProjectContactsSchema';
import {
	deleteProjectContactMutationResponseSchema,
	deleteProjectContactPathParamsSchema,
} from './projectContacts/deleteProjectContactSchema';
import {
	getProjectContactPathParamsSchema,
	getProjectContactQueryResponseSchema,
} from './projectContacts/getProjectContactSchema';
import {
	getProjectContactsPathParamsSchema,
	getProjectContactsQueryResponseSchema,
} from './projectContacts/getProjectContactsSchema';
import {
	updateProjectContactMutationRequestSchema,
	updateProjectContactMutationResponseSchema,
	updateProjectContactPathParamsSchema,
} from './projectContacts/updateProjectContactSchema';
import {
	createProjectDocumentationFileMutationRequestSchema,
	createProjectDocumentationFileMutationResponseSchema,
	createProjectDocumentationFilePathParamsSchema,
} from './projectDocumentationFiles/createProjectDocumentationFileSchema';
import {
	deleteProjectDocumentationFileMutationResponseSchema,
	deleteProjectDocumentationFilePathParamsSchema,
} from './projectDocumentationFiles/deleteProjectDocumentationFileSchema';
import {
	getProjectDocumentationFilesPathParamsSchema,
	getProjectDocumentationFilesQueryResponseSchema,
} from './projectDocumentationFiles/getProjectDocumentationFilesSchema';
import {
	updateProjectDocumentationFileMutationRequestSchema,
	updateProjectDocumentationFileMutationResponseSchema,
	updateProjectDocumentationFilePathParamsSchema,
} from './projectDocumentationFiles/updateProjectDocumentationFileSchema';
import {
	createProjectIssueMutationRequestSchema,
	createProjectIssueMutationResponseSchema,
	createProjectIssuePathParamsSchema,
} from './projectIssues/createProjectIssueSchema';
import {
	deleteProjectIssueMutationResponseSchema,
	deleteProjectIssuePathParamsSchema,
} from './projectIssues/deleteProjectIssueSchema';
import {
	getProjectIssuePathParamsSchema,
	getProjectIssueQueryResponseSchema,
} from './projectIssues/getProjectIssueSchema';
import {
	getProjectIssuesQueryParamsSchema,
	getProjectIssuesQueryResponseSchema,
} from './projectIssues/getProjectIssuesSchema';
import {
	updateProjectIssueMutationRequestSchema,
	updateProjectIssueMutationResponseSchema,
	updateProjectIssuePathParamsSchema,
} from './projectIssues/updateProjectIssueSchema';
import {
	createProjectLabelMutationRequestSchema,
	createProjectLabelMutationResponseSchema,
} from './projectLabels/createProjectLabelSchema';
import {
	deleteProjectLabelMutationResponseSchema,
	deleteProjectLabelPathParamsSchema,
} from './projectLabels/deleteProjectLabelSchema';
import { getProjectLabelsQueryResponseSchema } from './projectLabels/getProjectLabelsSchema';
import {
	updateProjectLabelMutationRequestSchema,
	updateProjectLabelMutationResponseSchema,
	updateProjectLabelPathParamsSchema,
} from './projectLabels/updateProjectLabelSchema';
import {
	createManyProjectMediaFromFileMutationRequestSchema,
	createManyProjectMediaFromFileMutationResponseSchema,
} from './projectMedia/createManyProjectMediaFromFileSchema';
import {
	createProjectMediaBulkMutationRequestSchema,
	createProjectMediaBulkMutationResponseSchema,
} from './projectMedia/createProjectMediaBulkSchema';
import {
	createProjectMediaFromFileMutationRequestSchema,
	createProjectMediaFromFileMutationResponseSchema,
	createProjectMediaFromFilePathParamsSchema,
} from './projectMedia/createProjectMediaFromFileSchema';
import {
	createProjectMediaMutationRequestSchema,
	createProjectMediaMutationResponseSchema,
	createProjectMediaPathParamsSchema,
} from './projectMedia/createProjectMediaSchema';
import {
	deleteProjectMediaMutationResponseSchema,
	deleteProjectMediaPathParamsSchema,
} from './projectMedia/deleteProjectMediaSchema';
import {
	getProjectMediaFilePathParamsSchema,
	getProjectMediaFileQueryResponseSchema,
} from './projectMedia/getProjectMediaFileSchema';
import {
	getProjectMediaQueryParamsSchema,
	getProjectMediaQueryResponseSchema,
} from './projectMedia/getProjectMediaSchema';
import {
	updateProjectMediaMutationRequestSchema,
	updateProjectMediaMutationResponseSchema,
	updateProjectMediaPathParamsSchema,
} from './projectMedia/updateProjectMediaSchema';
import {
	createProjectMemberMutationRequestSchema,
	createProjectMemberMutationResponseSchema,
	createProjectMemberPathParamsSchema,
} from './projectMembers/createProjectMemberSchema';
import {
	deleteProjectMemberMutationResponseSchema,
	deleteProjectMemberPathParamsSchema,
} from './projectMembers/deleteProjectMemberSchema';
import {
	getProjectMemberPathParamsSchema,
	getProjectMemberQueryResponseSchema,
} from './projectMembers/getProjectMemberSchema';
import {
	getProjectMembersPathParamsSchema,
	getProjectMembersQueryResponseSchema,
} from './projectMembers/getProjectMembersSchema';
import {
	createProjectReportMutationRequestSchema,
	createProjectReportMutationResponseSchema,
	createProjectReportPathParamsSchema,
} from './projectReports/createProjectReportSchema';
import {
	deleteProjectReportMutationResponseSchema,
	deleteProjectReportPathParamsSchema,
} from './projectReports/deleteProjectReportSchema';
import {
	getProjectReportOptionsQueryParamsSchema,
	getProjectReportOptionsQueryResponseSchema,
} from './projectReports/getProjectReportOptionsSchema';
import {
	getProjectReportPathParamsSchema,
	getProjectReportQueryResponseSchema,
} from './projectReports/getProjectReportSchema';
import {
	getProjectReportsQueryParamsSchema,
	getProjectReportsQueryResponseSchema,
} from './projectReports/getProjectReportsSchema';
import {
	updateProjectReportMutationRequestSchema,
	updateProjectReportMutationResponseSchema,
	updateProjectReportPathParamsSchema,
} from './projectReports/updateProjectReportSchema';
import {
	createProjectSpecificationLineMutationRequestSchema,
	createProjectSpecificationLineMutationResponseSchema,
	createProjectSpecificationLinePathParamsSchema,
} from './projectSpecificationLines/createProjectSpecificationLineSchema';
import {
	createProjectSpecificationLinesMutationRequestSchema,
	createProjectSpecificationLinesMutationResponseSchema,
	createProjectSpecificationLinesPathParamsSchema,
} from './projectSpecificationLines/createProjectSpecificationLinesSchema';
import {
	deleteProjectSpecificationLineMutationResponseSchema,
	deleteProjectSpecificationLinePathParamsSchema,
} from './projectSpecificationLines/deleteProjectSpecificationLineSchema';
import {
	exportSpecificationMutationResponseSchema,
	exportSpecificationPathParamsSchema,
} from './projectSpecificationLines/exportSpecificationSchema';
import {
	getProjectSpecificationLineOptionsQueryParamsSchema,
	getProjectSpecificationLineOptionsQueryResponseSchema,
} from './projectSpecificationLines/getProjectSpecificationLineOptionsSchema';
import {
	getProjectSpecificationLinePathParamsSchema,
	getProjectSpecificationLineQueryResponseSchema,
} from './projectSpecificationLines/getProjectSpecificationLineSchema';
import {
	getProjectSpecificationLinesPathParamsSchema,
	getProjectSpecificationLinesQueryResponseSchema,
} from './projectSpecificationLines/getProjectSpecificationLinesSchema';
import {
	handleProjectSpecificationLinesMutationRequestSchema,
	handleProjectSpecificationLinesMutationResponseSchema,
	handleProjectSpecificationLinesPathParamsSchema,
} from './projectSpecificationLines/handleProjectSpecificationLinesSchema';
import {
	importSpecificationMutationResponseSchema,
	importSpecificationPathParamsSchema,
	importSpecificationQueryParamsSchema,
} from './projectSpecificationLines/importSpecificationSchema';
import {
	reorderProjectSpecificationLinesMutationRequestSchema,
	reorderProjectSpecificationLinesMutationResponseSchema,
	reorderProjectSpecificationLinesPathParamsSchema,
} from './projectSpecificationLines/reorderProjectSpecificationLinesSchema';
import {
	updateProjectSpecificationLineMutationRequestSchema,
	updateProjectSpecificationLineMutationResponseSchema,
	updateProjectSpecificationLinePathParamsSchema,
} from './projectSpecificationLines/updateProjectSpecificationLineSchema';
import {
	createProjectSpecificationSectionMutationRequestSchema,
	createProjectSpecificationSectionMutationResponseSchema,
	createProjectSpecificationSectionPathParamsSchema,
} from './projectSpecificationSections/createProjectSpecificationSectionSchema';
import {
	createProjectSpecificationSectionsMutationRequestSchema,
	createProjectSpecificationSectionsMutationResponseSchema,
	createProjectSpecificationSectionsPathParamsSchema,
} from './projectSpecificationSections/createProjectSpecificationSectionsSchema';
import {
	deleteProjectSpecificationSectionMutationResponseSchema,
	deleteProjectSpecificationSectionPathParamsSchema,
} from './projectSpecificationSections/deleteProjectSpecificationSectionSchema';
import {
	getProjectSpecificationSectionsPathParamsSchema,
	getProjectSpecificationSectionsQueryResponseSchema,
} from './projectSpecificationSections/getProjectSpecificationSectionsSchema';
import {
	handleProjectSpecificationSectionsMutationRequestSchema,
	handleProjectSpecificationSectionsMutationResponseSchema,
	handleProjectSpecificationSectionsPathParamsSchema,
} from './projectSpecificationSections/handleProjectSpecificationSectionsSchema';
import {
	reorderProjectSpecificationSectionsMutationRequestSchema,
	reorderProjectSpecificationSectionsMutationResponseSchema,
	reorderProjectSpecificationSectionsPathParamsSchema,
} from './projectSpecificationSections/reorderProjectSpecificationSectionsSchema';
import {
	updateProjectSpecificationSectionMutationRequestSchema,
	updateProjectSpecificationSectionMutationResponseSchema,
	updateProjectSpecificationSectionPathParamsSchema,
} from './projectSpecificationSections/updateProjectSpecificationSectionSchema';
import {
	createProjectStageChecklistItemMutationRequestSchema,
	createProjectStageChecklistItemMutationResponseSchema,
	createProjectStageChecklistItemPathParamsSchema,
} from './projectStageChecklistItems/createProjectStageChecklistItemSchema';
import {
	deleteProjectStageChecklistItemMutationResponseSchema,
	deleteProjectStageChecklistItemPathParamsSchema,
} from './projectStageChecklistItems/deleteProjectStageChecklistItemSchema';
import {
	getProjectStageChecklistItemsPathParamsSchema,
	getProjectStageChecklistItemsQueryResponseSchema,
} from './projectStageChecklistItems/getProjectStageChecklistItemsSchema';
import {
	reorderProjectStageChecklistsMutationRequestSchema,
	reorderProjectStageChecklistsMutationResponseSchema,
} from './projectStageChecklistItems/reorderProjectStageChecklistsSchema';
import {
	updateProjectStageChecklistItemMutationRequestSchema,
	updateProjectStageChecklistItemMutationResponseSchema,
	updateProjectStageChecklistItemPathParamsSchema,
} from './projectStageChecklistItems/updateProjectStageChecklistItemSchema';
import {
	createProjectWorkChecklistItemMutationRequestSchema,
	createProjectWorkChecklistItemMutationResponseSchema,
	createProjectWorkChecklistItemPathParamsSchema,
} from './projectWorkChecklistItems/createProjectWorkChecklistItemSchema';
import {
	deleteProjectWorkChecklistItemMutationResponseSchema,
	deleteProjectWorkChecklistItemPathParamsSchema,
} from './projectWorkChecklistItems/deleteProjectWorkChecklistItemSchema';
import {
	getProjectWorkChecklistItemsPathParamsSchema,
	getProjectWorkChecklistItemsQueryResponseSchema,
} from './projectWorkChecklistItems/getProjectWorkChecklistItemsSchema';
import {
	reorderProjectWorkChecklistsMutationRequestSchema,
	reorderProjectWorkChecklistsMutationResponseSchema,
} from './projectWorkChecklistItems/reorderProjectWorkChecklistsSchema';
import {
	updateProjectWorkChecklistItemMutationRequestSchema,
	updateProjectWorkChecklistItemMutationResponseSchema,
	updateProjectWorkChecklistItemPathParamsSchema,
} from './projectWorkChecklistItems/updateProjectWorkChecklistItemSchema';
import {
	createGanttLinkMutationRequestSchema,
	createGanttLinkMutationResponseSchema,
} from './projects/createGanttLinkSchema';
import {
	createProjectMutationRequestSchema,
	createProjectMutationResponseSchema,
} from './projects/createProjectSchema';
import {
	deleteGanttLinkMutationResponseSchema,
	deleteGanttLinkPathParamsSchema,
} from './projects/deleteGanttLinkSchema';
import {
	deleteLabelOnProjectMutationResponseSchema,
	deleteLabelOnProjectPathParamsSchema,
} from './projects/deleteLabelOnProjectSchema';
import {
	deleteProjectMutationResponseSchema,
	deleteProjectPathParamsSchema,
} from './projects/deleteProjectSchema';
import {
	generateProjectContractMutationResponseSchema,
	generateProjectContractPathParamsSchema,
} from './projects/generateProjectContractSchema';
import {
	getGanttDataPathParamsSchema,
	getGanttDataQueryResponseSchema,
} from './projects/getGanttDataSchema';
import {
	getLabelsOnProjectPathParamsSchema,
	getLabelsOnProjectQueryResponseSchema,
} from './projects/getLabelsOnProjectSchema';
import {
	getProjectAdditionalEventsPathParamsSchema,
	getProjectAdditionalEventsQueryResponseSchema,
} from './projects/getProjectAdditionalEventsSchema';
import {
	getProjectFinancesPathParamsSchema,
	getProjectFinancesQueryResponseSchema,
} from './projects/getProjectFinancesSchema';
import {
	getProjectFolderIdPathParamsSchema,
	getProjectFolderIdQueryResponseSchema,
} from './projects/getProjectFolderIdSchema';
import {
	getProjectInProgressCriteriaPathParamsSchema,
	getProjectInProgressCriteriaQueryResponseSchema,
} from './projects/getProjectInProgressCriteriaSchema';
import { getProjectOptionsQueryResponseSchema } from './projects/getProjectOptionsSchema';
import {
	getProjectPathParamsSchema,
	getProjectQueryResponseSchema,
} from './projects/getProjectSchema';
import {
	getProjectTitlePathParamsSchema,
	getProjectTitleQueryResponseSchema,
} from './projects/getProjectTitleSchema';
import {
	getProjectsQueryParamsSchema,
	getProjectsQueryResponseSchema,
} from './projects/getProjectsSchema';
import { getTopProjectByIncomeQueryResponseSchema } from './projects/getTopProjectByIncomeSchema';
import { getTopProjectByOutcomeQueryResponseSchema } from './projects/getTopProjectByOutcomeSchema';
import {
	reorderProjectsMutationRequestSchema,
	reorderProjectsMutationResponseSchema,
} from './projects/reorderProjectsSchema';
import {
	setLabelsOnProjectMutationRequestSchema,
	setLabelsOnProjectMutationResponseSchema,
	setLabelsOnProjectPathParamsSchema,
} from './projects/setLabelsOnProjectSchema';
import {
	synchronizeUnitPricesByProjectMutationResponseSchema,
	synchronizeUnitPricesByProjectPathParamsSchema,
} from './projects/synchronizeUnitPricesByProjectSchema';
import {
	updateGanttWorkMutationRequestSchema,
	updateGanttWorkMutationResponseSchema,
	updateGanttWorkPathParamsSchema,
} from './projects/updateGanttWorkSchema';
import {
	updateProjectMutationRequestSchema,
	updateProjectMutationResponseSchema,
	updateProjectPathParamsSchema,
} from './projects/updateProjectSchema';
import {
	createProjectResourceMutationRequestSchema,
	createProjectResourceMutationResponseSchema,
	createProjectResourcePathParamsSchema,
} from './projectsResources/createProjectResourceSchema';
import {
	deleteProjectResourceMutationResponseSchema,
	deleteProjectResourcePathParamsSchema,
} from './projectsResources/deleteProjectResourceSchema';
import {
	getProjectResourcePathParamsSchema,
	getProjectResourceQueryResponseSchema,
} from './projectsResources/getProjectResourceSchema';
import {
	getProjectResourcesQueryParamsSchema,
	getProjectResourcesQueryResponseSchema,
} from './projectsResources/getProjectResourcesSchema';
import {
	updateProjectResourceMutationRequestSchema,
	updateProjectResourceMutationResponseSchema,
	updateProjectResourcePathParamsSchema,
} from './projectsResources/updateProjectResourceSchema';
import {
	createProjectStageMutationRequestSchema,
	createProjectStageMutationResponseSchema,
	createProjectStagePathParamsSchema,
} from './projectsStages/createProjectStageSchema';
import {
	deleteProjectStageMutationResponseSchema,
	deleteProjectStagePathParamsSchema,
} from './projectsStages/deleteProjectStageSchema';
import {
	getProjectStageOptionsQueryParamsSchema,
	getProjectStageOptionsQueryResponseSchema,
} from './projectsStages/getProjectStageOptionsSchema';
import {
	getProjectStagePathParamsSchema,
	getProjectStageQueryResponseSchema,
} from './projectsStages/getProjectStageSchema';
import {
	getProjectStagesPathParamsSchema,
	getProjectStagesQueryResponseSchema,
} from './projectsStages/getProjectStagesSchema';
import {
	reorderProjectStagesMutationRequestSchema,
	reorderProjectStagesMutationResponseSchema,
} from './projectsStages/reorderProjectStagesSchema';
import {
	updateProjectStageMutationRequestSchema,
	updateProjectStageMutationResponseSchema,
	updateProjectStagePathParamsSchema,
} from './projectsStages/updateProjectStageSchema';
import {
	createProjectWorkMutationRequestSchema,
	createProjectWorkMutationResponseSchema,
	createProjectWorkPathParamsSchema,
} from './projectsWorks/createProjectWorkSchema';
import {
	deleteProjectWorkDependencyMutationRequestSchema,
	deleteProjectWorkDependencyMutationResponseSchema,
	deleteProjectWorkDependencyPathParamsSchema,
} from './projectsWorks/deleteProjectWorkDependencySchema';
import {
	deleteProjectWorkMutationResponseSchema,
	deleteProjectWorkPathParamsSchema,
} from './projectsWorks/deleteProjectWorkSchema';
import {
	getProjectWorkOptionsQueryParamsSchema,
	getProjectWorkOptionsQueryResponseSchema,
} from './projectsWorks/getProjectWorkOptionsSchema';
import {
	getProjectWorkPathParamsSchema,
	getProjectWorkQueryResponseSchema,
} from './projectsWorks/getProjectWorkSchema';
import {
	getProjectWorksQueryParamsSchema,
	getProjectWorksQueryResponseSchema,
} from './projectsWorks/getProjectWorksSchema';
import {
	reorderProjectWorksMutationRequestSchema,
	reorderProjectWorksMutationResponseSchema,
} from './projectsWorks/reorderProjectWorksSchema';
import {
	swapProjectWorkMutationRequestSchema,
	swapProjectWorkMutationResponseSchema,
	swapProjectWorkPathParamsSchema,
} from './projectsWorks/swapProjectWorkSchema';
import {
	updateProjectWorkMutationRequestSchema,
	updateProjectWorkMutationResponseSchema,
	updateProjectWorkPathParamsSchema,
} from './projectsWorks/updateProjectWorkSchema';
import { sendNotificationMutationResponseSchema } from './pusher/sendNotificationSchema';
import {
	createResourceSupplierMutationRequestSchema,
	createResourceSupplierMutationResponseSchema,
	createResourceSupplierPathParamsSchema,
} from './resourceSuppliers/createResourceSupplierSchema';
import {
	deleteResourceSupplierMutationResponseSchema,
	deleteResourceSupplierPathParamsSchema,
} from './resourceSuppliers/deleteResourceSupplierSchema';
import {
	getResourceSupplierPathParamsSchema,
	getResourceSupplierQueryResponseSchema,
} from './resourceSuppliers/getResourceSupplierSchema';
import {
	getResourceSuppliersPathParamsSchema,
	getResourceSuppliersQueryResponseSchema,
} from './resourceSuppliers/getResourceSuppliersSchema';
import {
	updateResourceSupplierMutationRequestSchema,
	updateResourceSupplierMutationResponseSchema,
	updateResourceSupplierPathParamsSchema,
} from './resourceSuppliers/updateResourceSupplierSchema';
import {
	createResourceMutationRequestSchema,
	createResourceMutationResponseSchema,
} from './resources/createResourceSchema';
import {
	deleteResourceMutationResponseSchema,
	deleteResourcePathParamsSchema,
} from './resources/deleteResourceSchema';
import {
	getResourcePathParamsSchema,
	getResourceQueryResponseSchema,
} from './resources/getResourceSchema';
import {
	getResourcesOptionsQueryParamsSchema,
	getResourcesOptionsQueryResponseSchema,
} from './resources/getResourcesOptionsSchema';
import { getResourcesQueryResponseSchema } from './resources/getResourcesSchema';
import {
	updateResourceMutationRequestSchema,
	updateResourceMutationResponseSchema,
	updateResourcePathParamsSchema,
} from './resources/updateResourceSchema';
import {
	createServiceMutationRequestSchema,
	createServiceMutationResponseSchema,
} from './services/createServiceSchema';
import {
	deleteServiceMutationResponseSchema,
	deleteServicePathParamsSchema,
} from './services/deleteServiceSchema';
import {
	getServicePathParamsSchema,
	getServiceQueryResponseSchema,
} from './services/getServiceSchema';
import { getServicesQueryResponseSchema } from './services/getServicesSchema';
import {
	updateServiceMutationRequestSchema,
	updateServiceMutationResponseSchema,
	updateServicePathParamsSchema,
} from './services/updateServiceSchema';
import { getCurrentSessionQueryResponseSchema } from './sessions/getCurrentSessionSchema';
import { getSessionsQueryResponseSchema } from './sessions/getSessionsSchema';
import { revokeAllSessionsMutationResponseSchema } from './sessions/revokeAllSessionsSchema';
import {
	revokeSessionMutationResponseSchema,
	revokeSessionPathParamsSchema,
} from './sessions/revokeSessionSchema';
import {
	getSettingPathParamsSchema,
	getSettingQueryResponseSchema,
} from './settings/getSettingSchema';
import { getSettingsQueryResponseSchema } from './settings/getSettingsSchema';
import {
	setSettingValueMutationRequestSchema,
	setSettingValueMutationResponseSchema,
	setSettingValuePathParamsSchema,
} from './settings/setSettingValueSchema';
import {
	createStageWorkMutationRequestSchema,
	createStageWorkMutationResponseSchema,
	createStageWorkPathParamsSchema,
} from './stageWorks/createStageWorkSchema';
import {
	deleteStageWorkMutationResponseSchema,
	deleteStageWorkPathParamsSchema,
} from './stageWorks/deleteStageWorkSchema';
import {
	getStageWorkPathParamsSchema,
	getStageWorkQueryResponseSchema,
} from './stageWorks/getStageWorkSchema';
import {
	getStageWorksPathParamsSchema,
	getStageWorksQueryResponseSchema,
} from './stageWorks/getStageWorksSchema';
import {
	updateStageWorkMutationRequestSchema,
	updateStageWorkMutationResponseSchema,
	updateStageWorkPathParamsSchema,
} from './stageWorks/updateStageWorkSchema';
import {
	createStageMutationRequestSchema,
	createStageMutationResponseSchema,
} from './stages/createStageSchema';
import {
	deleteStageMutationResponseSchema,
	deleteStagePathParamsSchema,
} from './stages/deleteStageSchema';
import {
	getStagePathParamsSchema,
	getStageQueryResponseSchema,
} from './stages/getStageSchema';
import { getStagesOptionsQueryResponseSchema } from './stages/getStagesOptionsSchema';
import { getStagesQueryResponseSchema } from './stages/getStagesSchema';
import {
	updateStageMutationRequestSchema,
	updateStageMutationResponseSchema,
	updateStagePathParamsSchema,
} from './stages/updateStageSchema';
import { getAllStorageItemsQueryResponseSchema } from './storage/getAllStorageItemsSchema';
import {
	getStorageItemsQueryParamsSchema,
	getStorageItemsQueryResponseSchema,
} from './storage/getStorageItemsSchema';
import {
	getStorageObjectBySha256PathParamsSchema,
	getStorageObjectBySha256QueryResponseSchema,
} from './storage/getStorageObjectBySha256Schema';
import { getTotalSizeQueryResponseSchema } from './storage/getTotalSizeSchema';
import { getTrashObjectsQueryResponseSchema } from './storage/getTrashObjectsSchema';
import {
	reorderStorageItemsMutationRequestSchema,
	reorderStorageItemsMutationResponseSchema,
} from './storage/reorderStorageItemsSchema';
import {
	uploadFileMutationRequestSchema,
	uploadFileMutationResponseSchema,
} from './storage/uploadFileSchema';
import {
	viewStorageObjectPathParamsSchema,
	viewStorageObjectQueryResponseSchema,
} from './storage/viewStorageObjectSchema';
import {
	deleteStorageObjectMutationResponseSchema,
	deleteStorageObjectPathParamsSchema,
} from './storageObjects/deleteStorageObjectSchema';
import {
	getStorageObjectPathParamsSchema,
	getStorageObjectQueryResponseSchema,
} from './storageObjects/getStorageObjectSchema';
import { getStorageObjectsQueryResponseSchema } from './storageObjects/getStorageObjectsSchema';
import {
	createSupplyOrderItemMutationRequestSchema,
	createSupplyOrderItemMutationResponseSchema,
	createSupplyOrderItemPathParamsSchema,
} from './supplyOrderItems/createSupplyOrderItemSchema';
import {
	deleteSupplyOrderItemMutationResponseSchema,
	deleteSupplyOrderItemPathParamsSchema,
} from './supplyOrderItems/deleteSupplyOrderItemSchema';
import {
	getSupplyOrderItemPathParamsSchema,
	getSupplyOrderItemQueryResponseSchema,
} from './supplyOrderItems/getSupplyOrderItemSchema';
import {
	getSupplyOrderItemsPathParamsSchema,
	getSupplyOrderItemsQueryResponseSchema,
} from './supplyOrderItems/getSupplyOrderItemsSchema';
import {
	updateSupplyOrderItemMutationRequestSchema,
	updateSupplyOrderItemMutationResponseSchema,
	updateSupplyOrderItemPathParamsSchema,
} from './supplyOrderItems/updateSupplyOrderItemSchema';
import {
	createSupplyOrderMutationRequestSchema,
	createSupplyOrderMutationResponseSchema,
} from './supplyOrders/createSupplyOrderSchema';
import {
	deleteSupplyOrderMutationResponseSchema,
	deleteSupplyOrderPathParamsSchema,
} from './supplyOrders/deleteSupplyOrderSchema';
import {
	getSupplyOrderDeliveriesCountQueryParamsSchema,
	getSupplyOrderDeliveriesCountQueryResponseSchema,
} from './supplyOrders/getSupplyOrderDeliveriesCountSchema';
import { getSupplyOrderDeliveryEventsQueryResponseSchema } from './supplyOrders/getSupplyOrderDeliveryEventsSchema';
import {
	getSupplyOrderPathParamsSchema,
	getSupplyOrderQueryResponseSchema,
} from './supplyOrders/getSupplyOrderSchema';
import {
	getSupplyOrdersOptionsQueryParamsSchema,
	getSupplyOrdersOptionsQueryResponseSchema,
} from './supplyOrders/getSupplyOrdersOptionsSchema';
import {
	getSupplyOrdersQueryParamsSchema,
	getSupplyOrdersQueryResponseSchema,
} from './supplyOrders/getSupplyOrdersSchema';
import {
	updateSupplyOrderMutationRequestSchema,
	updateSupplyOrderMutationResponseSchema,
	updateSupplyOrderPathParamsSchema,
} from './supplyOrders/updateSupplyOrderSchema';
import {
	createSupplyRequestMutationRequestSchema,
	createSupplyRequestMutationResponseSchema,
} from './supplyRequests/createSupplyRequestSchema';
import {
	deleteSupplyRequestMutationResponseSchema,
	deleteSupplyRequestPathParamsSchema,
} from './supplyRequests/deleteSupplyRequestSchema';
import {
	getSupplyRequestPathParamsSchema,
	getSupplyRequestQueryResponseSchema,
} from './supplyRequests/getSupplyRequestSchema';
import {
	getSupplyRequestsOptionsQueryParamsSchema,
	getSupplyRequestsOptionsQueryResponseSchema,
} from './supplyRequests/getSupplyRequestsOptionsSchema';
import {
	getSupplyRequestsQueryParamsSchema,
	getSupplyRequestsQueryResponseSchema,
} from './supplyRequests/getSupplyRequestsSchema';
import {
	updateSupplyRequestMutationRequestSchema,
	updateSupplyRequestMutationResponseSchema,
	updateSupplyRequestPathParamsSchema,
} from './supplyRequests/updateSupplyRequestSchema';
import {
	createChecklistItemMutationRequestSchema,
	createChecklistItemMutationResponseSchema,
	createChecklistItemPathParamsSchema,
} from './taskChecklistItems/createChecklistItemSchema';
import {
	deleteChecklistItemMutationResponseSchema,
	deleteChecklistItemPathParamsSchema,
} from './taskChecklistItems/deleteChecklistItemSchema';
import {
	updateChecklistItemMutationRequestSchema,
	updateChecklistItemMutationResponseSchema,
	updateChecklistItemPathParamsSchema,
} from './taskChecklistItems/updateChecklistItemSchema';
import {
	createTaskChecklistMutationRequestSchema,
	createTaskChecklistMutationResponseSchema,
	createTaskChecklistPathParamsSchema,
} from './taskChecklists/createTaskChecklistSchema';
import {
	deleteTaskChecklistMutationResponseSchema,
	deleteTaskChecklistPathParamsSchema,
} from './taskChecklists/deleteTaskChecklistSchema';
import {
	updateTaskChecklistMutationRequestSchema,
	updateTaskChecklistMutationResponseSchema,
	updateTaskChecklistPathParamsSchema,
} from './taskChecklists/updateTaskChecklistSchema';
import {
	createTaskLabelMutationRequestSchema,
	createTaskLabelMutationResponseSchema,
} from './taskLabels/createTaskLabelSchema';
import {
	deleteTaskLabelMutationResponseSchema,
	deleteTaskLabelPathParamsSchema,
} from './taskLabels/deleteTaskLabelSchema';
import { getTaskLabelsQueryResponseSchema } from './taskLabels/getTaskLabelsSchema';
import {
	updateTaskLabelMutationRequestSchema,
	updateTaskLabelMutationResponseSchema,
	updateTaskLabelPathParamsSchema,
} from './taskLabels/updateTaskLabelSchema';
import {
	createTaskMemberMutationRequestSchema,
	createTaskMemberMutationResponseSchema,
	createTaskMemberPathParamsSchema,
} from './taskMembers/createTaskMemberSchema';
import {
	deleteTaskMemberMutationResponseSchema,
	deleteTaskMemberPathParamsSchema,
} from './taskMembers/deleteTaskMemberSchema';
import {
	getTaskMembersPathParamsSchema,
	getTaskMembersQueryResponseSchema,
} from './taskMembers/getTaskMembersSchema';
import {
	updateTaskMemberMutationRequestSchema,
	updateTaskMemberMutationResponseSchema,
	updateTaskMemberPathParamsSchema,
} from './taskMembers/updateTaskMemberSchema';
import {
	updateTaskMembersMutationRequestSchema,
	updateTaskMembersMutationResponseSchema,
} from './taskMembers/updateTaskMembersSchema';
import {
	createTaskFromCommentMutationRequestSchema,
	createTaskFromCommentMutationResponseSchema,
	createTaskFromCommentPathParamsSchema,
} from './tasks/createTaskFromCommentSchema';
import {
	createTaskMutationRequestSchema,
	createTaskMutationResponseSchema,
} from './tasks/createTaskSchema';
import {
	delegateTaskMutationRequestSchema,
	delegateTaskMutationResponseSchema,
	delegateTaskPathParamsSchema,
} from './tasks/delegateTaskSchema';
import {
	deleteLabelOnTaskMutationResponseSchema,
	deleteLabelOnTaskPathParamsSchema,
} from './tasks/deleteLabelOnTaskSchema';
import {
	deleteTaskMutationResponseSchema,
	deleteTaskPathParamsSchema,
} from './tasks/deleteTaskSchema';
import {
	deleteTasksMutationRequestSchema,
	deleteTasksMutationResponseSchema,
} from './tasks/deleteTasksSchema';
import {
	getLabelsOnTaskPathParamsSchema,
	getLabelsOnTaskQueryResponseSchema,
} from './tasks/getLabelsOnTaskSchema';
import {
	getTaskPathParamsSchema,
	getTaskQueryResponseSchema,
} from './tasks/getTaskSchema';
import {
	getTaskTitlePathParamsSchema,
	getTaskTitleQueryResponseSchema,
} from './tasks/getTaskTitleSchema';
import { getTasksOptionsQueryResponseSchema } from './tasks/getTasksOptionsSchema';
import {
	getTasksQueryParamsSchema,
	getTasksQueryResponseSchema,
} from './tasks/getTasksSchema';
import { getTasksStatsQueryResponseSchema } from './tasks/getTasksStatsSchema';
import {
	rejectTaskMutationRequestSchema,
	rejectTaskMutationResponseSchema,
	rejectTaskPathParamsSchema,
} from './tasks/rejectTaskSchema';
import {
	reorderTasksMutationRequestSchema,
	reorderTasksMutationResponseSchema,
} from './tasks/reorderTasksSchema';
import {
	setLabelsOnTaskMutationRequestSchema,
	setLabelsOnTaskMutationResponseSchema,
	setLabelsOnTaskPathParamsSchema,
} from './tasks/setLabelsOnTaskSchema';
import {
	updateTaskMutationRequestSchema,
	updateTaskMutationResponseSchema,
	updateTaskPathParamsSchema,
} from './tasks/updateTaskSchema';
import {
	updateTasksMutationRequestSchema,
	updateTasksMutationResponseSchema,
} from './tasks/updateTasksSchema';
import {
	createTaskEntityMutationResponseSchema,
	createTaskEntityPathParamsSchema,
} from './tasksEntities/createTaskEntitySchema';
import {
	createTasksEntityMutationRequestSchema,
	createTasksEntityMutationResponseSchema,
} from './tasksEntities/createTasksEntitySchema';
import {
	deleteTaskEntityMutationResponseSchema,
	deleteTaskEntityPathParamsSchema,
} from './tasksEntities/deleteTaskEntitySchema';
import {
	getTaskEntitiesPathParamsSchema,
	getTaskEntitiesQueryResponseSchema,
} from './tasksEntities/getTaskEntitiesSchema';
import {
	reorderTaskEntitiesMutationRequestSchema,
	reorderTaskEntitiesMutationResponseSchema,
	reorderTaskEntitiesPathParamsSchema,
} from './tasksEntities/reorderTaskEntitiesSchema';
import { sendPushMutationResponseSchema } from './telegramNotifications/sendPushSchema';
import {
	createTransactionMutationRequestSchema,
	createTransactionMutationResponseSchema,
} from './transactions/createTransactionSchema';
import {
	deleteTransactionMutationResponseSchema,
	deleteTransactionPathParamsSchema,
} from './transactions/deleteTransactionSchema';
import {
	getTransactionPathParamsSchema,
	getTransactionQueryResponseSchema,
} from './transactions/getTransactionSchema';
import {
	getTransactionsOptionsQueryParamsSchema,
	getTransactionsOptionsQueryResponseSchema,
} from './transactions/getTransactionsOptionsSchema';
import {
	getTransactionsQueryParamsSchema,
	getTransactionsQueryResponseSchema,
} from './transactions/getTransactionsSchema';
import {
	updateTransactionMutationRequestSchema,
	updateTransactionMutationResponseSchema,
	updateTransactionPathParamsSchema,
} from './transactions/updateTransactionSchema';
import {
	createUnitMeasureMutationRequestSchema,
	createUnitMeasureMutationResponseSchema,
} from './unitMeasures/createUnitMeasureSchema';
import {
	deleteUnitMeasureMutationResponseSchema,
	deleteUnitMeasurePathParamsSchema,
} from './unitMeasures/deleteUnitMeasureSchema';
import {
	getUnitMeasurePathParamsSchema,
	getUnitMeasureQueryResponseSchema,
} from './unitMeasures/getUnitMeasureSchema';
import { getUnitMeasuresOptionsQueryResponseSchema } from './unitMeasures/getUnitMeasuresOptionsSchema';
import { getUnitMeasuresQueryResponseSchema } from './unitMeasures/getUnitMeasuresSchema';
import {
	updateUnitMeasureMutationRequestSchema,
	updateUnitMeasureMutationResponseSchema,
	updateUnitMeasurePathParamsSchema,
} from './unitMeasures/updateUnitMeasureSchema';
import {
	changePassword400Schema,
	changePassword403Schema,
	changePasswordMutationRequestSchema,
	changePasswordMutationResponseSchema,
	changePasswordPathParamsSchema,
} from './users/changePasswordSchema';
import {
	createUserMutationRequestSchema,
	createUserMutationResponseSchema,
} from './users/createUserSchema';
import {
	deletePasswordMutationResponseSchema,
	deletePasswordPathParamsSchema,
} from './users/deletePasswordSchema';
import {
	deleteUserMutationResponseSchema,
	deleteUserPathParamsSchema,
} from './users/deleteUserSchema';
import {
	getUserPathParamsSchema,
	getUserQueryResponseSchema,
} from './users/getUserSchema';
import {
	getUsersOptionsQueryParamsSchema,
	getUsersOptionsQueryResponseSchema,
} from './users/getUsersOptionsSchema';
import {
	getUsersQueryParamsSchema,
	getUsersQueryResponseSchema,
} from './users/getUsersSchema';
import {
	updateUserMutationRequestSchema,
	updateUserMutationResponseSchema,
	updateUserPathParamsSchema,
} from './users/updateUserSchema';
import {
	createWorkActItemMutationRequestSchema,
	createWorkActItemMutationResponseSchema,
	createWorkActItemPathParamsSchema,
} from './workActItems/createWorkActItemSchema';
import {
	deleteWorkActItemMutationResponseSchema,
	deleteWorkActItemPathParamsSchema,
} from './workActItems/deleteWorkActItemSchema';
import {
	getWorkActItemPathParamsSchema,
	getWorkActItemQueryResponseSchema,
} from './workActItems/getWorkActItemSchema';
import {
	getWorkActItemsPathParamsSchema,
	getWorkActItemsQueryResponseSchema,
} from './workActItems/getWorkActItemsSchema';
import {
	updateWorkActItemMutationRequestSchema,
	updateWorkActItemMutationResponseSchema,
	updateWorkActItemPathParamsSchema,
} from './workActItems/updateWorkActItemSchema';
import {
	createWorkActMutationRequestSchema,
	createWorkActMutationResponseSchema,
} from './workActs/createWorkActSchema';
import {
	deleteWorkActMutationResponseSchema,
	deleteWorkActPathParamsSchema,
} from './workActs/deleteWorkActSchema';
import {
	getWorkActPathParamsSchema,
	getWorkActQueryResponseSchema,
} from './workActs/getWorkActSchema';
import {
	getWorkActsOptionsQueryParamsSchema,
	getWorkActsOptionsQueryResponseSchema,
} from './workActs/getWorkActsOptionsSchema';
import {
	getWorkActsQueryParamsSchema,
	getWorkActsQueryResponseSchema,
} from './workActs/getWorkActsSchema';
import {
	updateWorkActMutationRequestSchema,
	updateWorkActMutationResponseSchema,
	updateWorkActPathParamsSchema,
} from './workActs/updateWorkActSchema';
import {
	createWorkResourceMutationRequestSchema,
	createWorkResourceMutationResponseSchema,
	createWorkResourcePathParamsSchema,
} from './workResources/createWorkResourceSchema';
import {
	deleteWorkResourceMutationResponseSchema,
	deleteWorkResourcePathParamsSchema,
} from './workResources/deleteWorkResourceSchema';
import {
	getWorkResourcePathParamsSchema,
	getWorkResourceQueryResponseSchema,
} from './workResources/getWorkResourceSchema';
import {
	getWorkResourcesPathParamsSchema,
	getWorkResourcesQueryResponseSchema,
} from './workResources/getWorkResourcesSchema';
import {
	updateWorkResourceMutationRequestSchema,
	updateWorkResourceMutationResponseSchema,
	updateWorkResourcePathParamsSchema,
} from './workResources/updateWorkResourceSchema';
import {
	createWorkSubcontractorMutationRequestSchema,
	createWorkSubcontractorMutationResponseSchema,
	createWorkSubcontractorPathParamsSchema,
} from './workSubcontractors/createWorkSubcontractorSchema';
import {
	deleteWorkSubcontractorMutationResponseSchema,
	deleteWorkSubcontractorPathParamsSchema,
} from './workSubcontractors/deleteWorkSubcontractorSchema';
import {
	getSubcontractorOnWorkPathParamsSchema,
	getSubcontractorOnWorkQueryResponseSchema,
} from './workSubcontractors/getSubcontractorOnWorkSchema';
import {
	getWorkSubcontractorsPathParamsSchema,
	getWorkSubcontractorsQueryResponseSchema,
} from './workSubcontractors/getWorkSubcontractorsSchema';
import {
	updateWorkSubcontractorMutationRequestSchema,
	updateWorkSubcontractorMutationResponseSchema,
	updateWorkSubcontractorPathParamsSchema,
} from './workSubcontractors/updateWorkSubcontractorSchema';
import {
	createWorkMutationRequestSchema,
	createWorkMutationResponseSchema,
} from './works/createWorkSchema';
import {
	deleteWorkMutationResponseSchema,
	deleteWorkPathParamsSchema,
} from './works/deleteWorkSchema';
import {
	getWorkPathParamsSchema,
	getWorkQueryResponseSchema,
} from './works/getWorkSchema';
import {
	getWorksOptionsQueryParamsSchema,
	getWorksOptionsQueryResponseSchema,
} from './works/getWorksOptionsSchema';
import { getWorksQueryResponseSchema } from './works/getWorksSchema';
import {
	updateWorkMutationRequestSchema,
	updateWorkMutationResponseSchema,
	updateWorkPathParamsSchema,
} from './works/updateWorkSchema';

export const operations = {
	health: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: healthQueryResponseSchema,
			default: healthQueryResponseSchema,
		},
		errors: {},
	},
	signIn: {
		request: signInMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: signInMutationResponseSchema,
			default: signInMutationResponseSchema,
		},
		errors: {},
	},
	signOut: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: signOutMutationResponseSchema,
			default: signOutMutationResponseSchema,
		},
		errors: {},
	},
	oAuthAuthorize: {
		request: undefined,
		parameters: {
			path: oAuthAuthorizePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: oAuthAuthorizeQueryResponseSchema,
			default: oAuthAuthorizeQueryResponseSchema,
		},
		errors: {},
	},
	oAuthCallback: {
		request: undefined,
		parameters: {
			path: oAuthCallbackPathParamsSchema,
			query: oAuthCallbackQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: oAuthCallbackQueryResponseSchema,
			default: oAuthCallbackQueryResponseSchema,
		},
		errors: {},
	},
	getOAuthAccounts: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getOAuthAccountsQueryResponseSchema,
			default: getOAuthAccountsQueryResponseSchema,
		},
		errors: {},
	},
	linkOAuthAccount: {
		request: undefined,
		parameters: {
			path: linkOAuthAccountPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: linkOAuthAccountQueryResponseSchema,
			default: linkOAuthAccountQueryResponseSchema,
		},
		errors: {},
	},
	linkOAuthAccountCallback: {
		request: undefined,
		parameters: {
			path: linkOAuthAccountCallbackPathParamsSchema,
			query: linkOAuthAccountCallbackQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: linkOAuthAccountCallbackQueryResponseSchema,
			default: linkOAuthAccountCallbackQueryResponseSchema,
		},
		errors: {},
	},
	unlinkOAuthAccount: {
		request: undefined,
		parameters: {
			path: unlinkOAuthAccountPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: unlinkOAuthAccountMutationResponseSchema,
			default: unlinkOAuthAccountMutationResponseSchema,
		},
		errors: {},
	},
	getSessions: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getSessionsQueryResponseSchema,
			default: getSessionsQueryResponseSchema,
		},
		errors: {},
	},
	getCurrentSession: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getCurrentSessionQueryResponseSchema,
			default: getCurrentSessionQueryResponseSchema,
		},
		errors: {},
	},
	revokeSession: {
		request: undefined,
		parameters: {
			path: revokeSessionPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: revokeSessionMutationResponseSchema,
			default: revokeSessionMutationResponseSchema,
		},
		errors: {},
	},
	revokeAllSessions: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: revokeAllSessionsMutationResponseSchema,
			default: revokeAllSessionsMutationResponseSchema,
		},
		errors: {},
	},
	getNotifications: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getNotificationsQueryResponseSchema,
			default: getNotificationsQueryResponseSchema,
		},
		errors: {},
	},
	hasUnreadNotifications: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: hasUnreadNotificationsQueryResponseSchema,
			default: hasUnreadNotificationsQueryResponseSchema,
		},
		errors: {},
	},
	getNotification: {
		request: undefined,
		parameters: {
			path: getNotificationPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getNotificationQueryResponseSchema,
			default: getNotificationQueryResponseSchema,
		},
		errors: {},
	},
	updateNotification: {
		request: updateNotificationMutationRequestSchema,
		parameters: {
			path: updateNotificationPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateNotificationMutationResponseSchema,
			default: updateNotificationMutationResponseSchema,
		},
		errors: {},
	},
	deleteNotification: {
		request: undefined,
		parameters: {
			path: deleteNotificationPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteNotificationMutationResponseSchema,
			default: deleteNotificationMutationResponseSchema,
		},
		errors: {},
	},
	archiveAllNotifications: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: archiveAllNotificationsMutationResponseSchema,
			default: archiveAllNotificationsMutationResponseSchema,
		},
		errors: {},
	},
	getTasksOptions: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getTasksOptionsQueryResponseSchema,
			default: getTasksOptionsQueryResponseSchema,
		},
		errors: {},
	},
	getTasks: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getTasksQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getTasksQueryResponseSchema,
			default: getTasksQueryResponseSchema,
		},
		errors: {},
	},
	createTask: {
		request: createTaskMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createTaskMutationResponseSchema,
			default: createTaskMutationResponseSchema,
		},
		errors: {},
	},
	getTasksStats: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getTasksStatsQueryResponseSchema,
			default: getTasksStatsQueryResponseSchema,
		},
		errors: {},
	},
	getTask: {
		request: undefined,
		parameters: {
			path: getTaskPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getTaskQueryResponseSchema,
			default: getTaskQueryResponseSchema,
		},
		errors: {},
	},
	updateTask: {
		request: updateTaskMutationRequestSchema,
		parameters: {
			path: updateTaskPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateTaskMutationResponseSchema,
			default: updateTaskMutationResponseSchema,
		},
		errors: {},
	},
	delegateTask: {
		request: delegateTaskMutationRequestSchema,
		parameters: {
			path: delegateTaskPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: delegateTaskMutationResponseSchema,
			default: delegateTaskMutationResponseSchema,
		},
		errors: {},
	},
	deleteTask: {
		request: undefined,
		parameters: {
			path: deleteTaskPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteTaskMutationResponseSchema,
			default: deleteTaskMutationResponseSchema,
		},
		errors: {},
	},
	getTaskTitle: {
		request: undefined,
		parameters: {
			path: getTaskTitlePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getTaskTitleQueryResponseSchema,
			default: getTaskTitleQueryResponseSchema,
		},
		errors: {},
	},
	reorderTasks: {
		request: reorderTasksMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: reorderTasksMutationResponseSchema,
			default: reorderTasksMutationResponseSchema,
		},
		errors: {},
	},
	createTaskFromComment: {
		request: createTaskFromCommentMutationRequestSchema,
		parameters: {
			path: createTaskFromCommentPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createTaskFromCommentMutationResponseSchema,
			default: createTaskFromCommentMutationResponseSchema,
		},
		errors: {},
	},
	updateTasks: {
		request: updateTasksMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateTasksMutationResponseSchema,
			default: updateTasksMutationResponseSchema,
		},
		errors: {},
	},
	rejectTask: {
		request: rejectTaskMutationRequestSchema,
		parameters: {
			path: rejectTaskPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: rejectTaskMutationResponseSchema,
			default: rejectTaskMutationResponseSchema,
		},
		errors: {},
	},
	getLabelsOnTask: {
		request: undefined,
		parameters: {
			path: getLabelsOnTaskPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getLabelsOnTaskQueryResponseSchema,
			default: getLabelsOnTaskQueryResponseSchema,
		},
		errors: {},
	},
	setLabelsOnTask: {
		request: setLabelsOnTaskMutationRequestSchema,
		parameters: {
			path: setLabelsOnTaskPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: setLabelsOnTaskMutationResponseSchema,
			default: setLabelsOnTaskMutationResponseSchema,
		},
		errors: {},
	},
	deleteLabelOnTask: {
		request: undefined,
		parameters: {
			path: deleteLabelOnTaskPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteLabelOnTaskMutationResponseSchema,
			default: deleteLabelOnTaskMutationResponseSchema,
		},
		errors: {},
	},
	deleteTasks: {
		request: deleteTasksMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteTasksMutationResponseSchema,
			default: deleteTasksMutationResponseSchema,
		},
		errors: {},
	},
	getTaskMembers: {
		request: undefined,
		parameters: {
			path: getTaskMembersPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getTaskMembersQueryResponseSchema,
			default: getTaskMembersQueryResponseSchema,
		},
		errors: {},
	},
	createTaskMember: {
		request: createTaskMemberMutationRequestSchema,
		parameters: {
			path: createTaskMemberPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createTaskMemberMutationResponseSchema,
			default: createTaskMemberMutationResponseSchema,
		},
		errors: {},
	},
	updateTaskMember: {
		request: updateTaskMemberMutationRequestSchema,
		parameters: {
			path: updateTaskMemberPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateTaskMemberMutationResponseSchema,
			default: updateTaskMemberMutationResponseSchema,
		},
		errors: {},
	},
	deleteTaskMember: {
		request: undefined,
		parameters: {
			path: deleteTaskMemberPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteTaskMemberMutationResponseSchema,
			default: deleteTaskMemberMutationResponseSchema,
		},
		errors: {},
	},
	updateTaskMembers: {
		request: updateTaskMembersMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateTaskMembersMutationResponseSchema,
			default: updateTaskMembersMutationResponseSchema,
		},
		errors: {},
	},
	getTaskEntities: {
		request: undefined,
		parameters: {
			path: getTaskEntitiesPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getTaskEntitiesQueryResponseSchema,
			default: getTaskEntitiesQueryResponseSchema,
		},
		errors: {},
	},
	createTasksEntity: {
		request: createTasksEntityMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createTasksEntityMutationResponseSchema,
			default: createTasksEntityMutationResponseSchema,
		},
		errors: {},
	},
	createTaskEntity: {
		request: undefined,
		parameters: {
			path: createTaskEntityPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createTaskEntityMutationResponseSchema,
			default: createTaskEntityMutationResponseSchema,
		},
		errors: {},
	},
	deleteTaskEntity: {
		request: undefined,
		parameters: {
			path: deleteTaskEntityPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteTaskEntityMutationResponseSchema,
			default: deleteTaskEntityMutationResponseSchema,
		},
		errors: {},
	},
	reorderTaskEntities: {
		request: reorderTaskEntitiesMutationRequestSchema,
		parameters: {
			path: reorderTaskEntitiesPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: reorderTaskEntitiesMutationResponseSchema,
			default: reorderTaskEntitiesMutationResponseSchema,
		},
		errors: {},
	},
	sendNotification: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			201: sendNotificationMutationResponseSchema,
			default: sendNotificationMutationResponseSchema,
		},
		errors: {},
	},
	sendPush: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			201: sendPushMutationResponseSchema,
			default: sendPushMutationResponseSchema,
		},
		errors: {},
	},
	getProjectOptions: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getProjectOptionsQueryResponseSchema,
			default: getProjectOptionsQueryResponseSchema,
		},
		errors: {},
	},
	getProjects: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getProjectsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getProjectsQueryResponseSchema,
			default: getProjectsQueryResponseSchema,
		},
		errors: {},
	},
	createProject: {
		request: createProjectMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createProjectMutationResponseSchema,
			default: createProjectMutationResponseSchema,
		},
		errors: {},
	},
	getProject: {
		request: undefined,
		parameters: {
			path: getProjectPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getProjectQueryResponseSchema,
			default: getProjectQueryResponseSchema,
		},
		errors: {},
	},
	updateProject: {
		request: updateProjectMutationRequestSchema,
		parameters: {
			path: updateProjectPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateProjectMutationResponseSchema,
			default: updateProjectMutationResponseSchema,
		},
		errors: {},
	},
	deleteProject: {
		request: undefined,
		parameters: {
			path: deleteProjectPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteProjectMutationResponseSchema,
			default: deleteProjectMutationResponseSchema,
		},
		errors: {},
	},
	getProjectTitle: {
		request: undefined,
		parameters: {
			path: getProjectTitlePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getProjectTitleQueryResponseSchema,
			default: getProjectTitleQueryResponseSchema,
		},
		errors: {},
	},
	getProjectAdditionalEvents: {
		request: undefined,
		parameters: {
			path: getProjectAdditionalEventsPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getProjectAdditionalEventsQueryResponseSchema,
			default: getProjectAdditionalEventsQueryResponseSchema,
		},
		errors: {},
	},
	getProjectFolderId: {
		request: undefined,
		parameters: {
			path: getProjectFolderIdPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getProjectFolderIdQueryResponseSchema,
			default: getProjectFolderIdQueryResponseSchema,
		},
		errors: {},
	},
	getProjectFinances: {
		request: undefined,
		parameters: {
			path: getProjectFinancesPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getProjectFinancesQueryResponseSchema,
			default: getProjectFinancesQueryResponseSchema,
		},
		errors: {},
	},
	getTopProjectByIncome: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getTopProjectByIncomeQueryResponseSchema,
			default: getTopProjectByIncomeQueryResponseSchema,
		},
		errors: {},
	},
	getTopProjectByOutcome: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getTopProjectByOutcomeQueryResponseSchema,
			default: getTopProjectByOutcomeQueryResponseSchema,
		},
		errors: {},
	},
	synchronizeUnitPricesByProject: {
		request: undefined,
		parameters: {
			path: synchronizeUnitPricesByProjectPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: synchronizeUnitPricesByProjectMutationResponseSchema,
			default: synchronizeUnitPricesByProjectMutationResponseSchema,
		},
		errors: {},
	},
	getProjectInProgressCriteria: {
		request: undefined,
		parameters: {
			path: getProjectInProgressCriteriaPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getProjectInProgressCriteriaQueryResponseSchema,
			default: getProjectInProgressCriteriaQueryResponseSchema,
		},
		errors: {},
	},
	reorderProjects: {
		request: reorderProjectsMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: reorderProjectsMutationResponseSchema,
			default: reorderProjectsMutationResponseSchema,
		},
		errors: {},
	},
	generateProjectContract: {
		request: undefined,
		parameters: {
			path: generateProjectContractPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: generateProjectContractMutationResponseSchema,
			default: generateProjectContractMutationResponseSchema,
		},
		errors: {},
	},
	getLabelsOnProject: {
		request: undefined,
		parameters: {
			path: getLabelsOnProjectPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getLabelsOnProjectQueryResponseSchema,
			default: getLabelsOnProjectQueryResponseSchema,
		},
		errors: {},
	},
	setLabelsOnProject: {
		request: setLabelsOnProjectMutationRequestSchema,
		parameters: {
			path: setLabelsOnProjectPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: setLabelsOnProjectMutationResponseSchema,
			default: setLabelsOnProjectMutationResponseSchema,
		},
		errors: {},
	},
	deleteLabelOnProject: {
		request: undefined,
		parameters: {
			path: deleteLabelOnProjectPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteLabelOnProjectMutationResponseSchema,
			default: deleteLabelOnProjectMutationResponseSchema,
		},
		errors: {},
	},
	getGanttData: {
		request: undefined,
		parameters: {
			path: getGanttDataPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getGanttDataQueryResponseSchema,
			default: getGanttDataQueryResponseSchema,
		},
		errors: {},
	},
	updateGanttWork: {
		request: updateGanttWorkMutationRequestSchema,
		parameters: {
			path: updateGanttWorkPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateGanttWorkMutationResponseSchema,
			default: updateGanttWorkMutationResponseSchema,
		},
		errors: {},
	},
	createGanttLink: {
		request: createGanttLinkMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createGanttLinkMutationResponseSchema,
			default: createGanttLinkMutationResponseSchema,
		},
		errors: {},
	},
	deleteGanttLink: {
		request: undefined,
		parameters: {
			path: deleteGanttLinkPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteGanttLinkMutationResponseSchema,
			default: deleteGanttLinkMutationResponseSchema,
		},
		errors: {},
	},
	getProjectMedia: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getProjectMediaQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getProjectMediaQueryResponseSchema,
			default: getProjectMediaQueryResponseSchema,
		},
		errors: {},
	},
	getProjectMediaFile: {
		request: undefined,
		parameters: {
			path: getProjectMediaFilePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getProjectMediaFileQueryResponseSchema,
			default: getProjectMediaFileQueryResponseSchema,
		},
		errors: {},
	},
	createProjectMedia: {
		request: createProjectMediaMutationRequestSchema,
		parameters: {
			path: createProjectMediaPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createProjectMediaMutationResponseSchema,
			default: createProjectMediaMutationResponseSchema,
		},
		errors: {},
	},
	createProjectMediaBulk: {
		request: createProjectMediaBulkMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createProjectMediaBulkMutationResponseSchema,
			default: createProjectMediaBulkMutationResponseSchema,
		},
		errors: {},
	},
	createProjectMediaFromFile: {
		request: createProjectMediaFromFileMutationRequestSchema,
		parameters: {
			path: createProjectMediaFromFilePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createProjectMediaFromFileMutationResponseSchema,
			default: createProjectMediaFromFileMutationResponseSchema,
		},
		errors: {},
	},
	createManyProjectMediaFromFile: {
		request: createManyProjectMediaFromFileMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createManyProjectMediaFromFileMutationResponseSchema,
			default: createManyProjectMediaFromFileMutationResponseSchema,
		},
		errors: {},
	},
	updateProjectMedia: {
		request: updateProjectMediaMutationRequestSchema,
		parameters: {
			path: updateProjectMediaPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateProjectMediaMutationResponseSchema,
			default: updateProjectMediaMutationResponseSchema,
		},
		errors: {},
	},
	deleteProjectMedia: {
		request: undefined,
		parameters: {
			path: deleteProjectMediaPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteProjectMediaMutationResponseSchema,
			default: deleteProjectMediaMutationResponseSchema,
		},
		errors: {},
	},
	getProjectReportOptions: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getProjectReportOptionsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getProjectReportOptionsQueryResponseSchema,
			default: getProjectReportOptionsQueryResponseSchema,
		},
		errors: {},
	},
	getProjectReports: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getProjectReportsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getProjectReportsQueryResponseSchema,
			default: getProjectReportsQueryResponseSchema,
		},
		errors: {},
	},
	getProjectReport: {
		request: undefined,
		parameters: {
			path: getProjectReportPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getProjectReportQueryResponseSchema,
			default: getProjectReportQueryResponseSchema,
		},
		errors: {},
	},
	updateProjectReport: {
		request: updateProjectReportMutationRequestSchema,
		parameters: {
			path: updateProjectReportPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateProjectReportMutationResponseSchema,
			default: updateProjectReportMutationResponseSchema,
		},
		errors: {},
	},
	deleteProjectReport: {
		request: undefined,
		parameters: {
			path: deleteProjectReportPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteProjectReportMutationResponseSchema,
			default: deleteProjectReportMutationResponseSchema,
		},
		errors: {},
	},
	createProjectReport: {
		request: createProjectReportMutationRequestSchema,
		parameters: {
			path: createProjectReportPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createProjectReportMutationResponseSchema,
			default: createProjectReportMutationResponseSchema,
		},
		errors: {},
	},
	getProjectStageOptions: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getProjectStageOptionsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getProjectStageOptionsQueryResponseSchema,
			default: getProjectStageOptionsQueryResponseSchema,
		},
		errors: {},
	},
	getProjectStages: {
		request: undefined,
		parameters: {
			path: getProjectStagesPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getProjectStagesQueryResponseSchema,
			default: getProjectStagesQueryResponseSchema,
		},
		errors: {},
	},
	getProjectStage: {
		request: undefined,
		parameters: {
			path: getProjectStagePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getProjectStageQueryResponseSchema,
			default: getProjectStageQueryResponseSchema,
		},
		errors: {},
	},
	updateProjectStage: {
		request: updateProjectStageMutationRequestSchema,
		parameters: {
			path: updateProjectStagePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateProjectStageMutationResponseSchema,
			default: updateProjectStageMutationResponseSchema,
		},
		errors: {},
	},
	deleteProjectStage: {
		request: undefined,
		parameters: {
			path: deleteProjectStagePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteProjectStageMutationResponseSchema,
			default: deleteProjectStageMutationResponseSchema,
		},
		errors: {},
	},
	createProjectStage: {
		request: createProjectStageMutationRequestSchema,
		parameters: {
			path: createProjectStagePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createProjectStageMutationResponseSchema,
			default: createProjectStageMutationResponseSchema,
		},
		errors: {},
	},
	reorderProjectStages: {
		request: reorderProjectStagesMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: reorderProjectStagesMutationResponseSchema,
			default: reorderProjectStagesMutationResponseSchema,
		},
		errors: {},
	},
	getProjectWorkOptions: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getProjectWorkOptionsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getProjectWorkOptionsQueryResponseSchema,
			default: getProjectWorkOptionsQueryResponseSchema,
		},
		errors: {},
	},
	getProjectWorks: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getProjectWorksQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getProjectWorksQueryResponseSchema,
			default: getProjectWorksQueryResponseSchema,
		},
		errors: {},
	},
	getProjectWork: {
		request: undefined,
		parameters: {
			path: getProjectWorkPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getProjectWorkQueryResponseSchema,
			default: getProjectWorkQueryResponseSchema,
		},
		errors: {},
	},
	updateProjectWork: {
		request: updateProjectWorkMutationRequestSchema,
		parameters: {
			path: updateProjectWorkPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateProjectWorkMutationResponseSchema,
			default: updateProjectWorkMutationResponseSchema,
		},
		errors: {},
	},
	deleteProjectWork: {
		request: undefined,
		parameters: {
			path: deleteProjectWorkPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteProjectWorkMutationResponseSchema,
			default: deleteProjectWorkMutationResponseSchema,
		},
		errors: {},
	},
	createProjectWork: {
		request: createProjectWorkMutationRequestSchema,
		parameters: {
			path: createProjectWorkPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createProjectWorkMutationResponseSchema,
			default: createProjectWorkMutationResponseSchema,
		},
		errors: {},
	},
	swapProjectWork: {
		request: swapProjectWorkMutationRequestSchema,
		parameters: {
			path: swapProjectWorkPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: swapProjectWorkMutationResponseSchema,
			default: swapProjectWorkMutationResponseSchema,
		},
		errors: {},
	},
	reorderProjectWorks: {
		request: reorderProjectWorksMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: reorderProjectWorksMutationResponseSchema,
			default: reorderProjectWorksMutationResponseSchema,
		},
		errors: {},
	},
	deleteProjectWorkDependency: {
		request: deleteProjectWorkDependencyMutationRequestSchema,
		parameters: {
			path: deleteProjectWorkDependencyPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteProjectWorkDependencyMutationResponseSchema,
			default: deleteProjectWorkDependencyMutationResponseSchema,
		},
		errors: {},
	},
	getProjectResources: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getProjectResourcesQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getProjectResourcesQueryResponseSchema,
			default: getProjectResourcesQueryResponseSchema,
		},
		errors: {},
	},
	getProjectResource: {
		request: undefined,
		parameters: {
			path: getProjectResourcePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getProjectResourceQueryResponseSchema,
			default: getProjectResourceQueryResponseSchema,
		},
		errors: {},
	},
	updateProjectResource: {
		request: updateProjectResourceMutationRequestSchema,
		parameters: {
			path: updateProjectResourcePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateProjectResourceMutationResponseSchema,
			default: updateProjectResourceMutationResponseSchema,
		},
		errors: {},
	},
	deleteProjectResource: {
		request: undefined,
		parameters: {
			path: deleteProjectResourcePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteProjectResourceMutationResponseSchema,
			default: deleteProjectResourceMutationResponseSchema,
		},
		errors: {},
	},
	createProjectResource: {
		request: createProjectResourceMutationRequestSchema,
		parameters: {
			path: createProjectResourcePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createProjectResourceMutationResponseSchema,
			default: createProjectResourceMutationResponseSchema,
		},
		errors: {},
	},
	getProjectDocumentationFiles: {
		request: undefined,
		parameters: {
			path: getProjectDocumentationFilesPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getProjectDocumentationFilesQueryResponseSchema,
			default: getProjectDocumentationFilesQueryResponseSchema,
		},
		errors: {},
	},
	createProjectDocumentationFile: {
		request: createProjectDocumentationFileMutationRequestSchema,
		parameters: {
			path: createProjectDocumentationFilePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createProjectDocumentationFileMutationResponseSchema,
			default: createProjectDocumentationFileMutationResponseSchema,
		},
		errors: {},
	},
	updateProjectDocumentationFile: {
		request: updateProjectDocumentationFileMutationRequestSchema,
		parameters: {
			path: updateProjectDocumentationFilePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateProjectDocumentationFileMutationResponseSchema,
			default: updateProjectDocumentationFileMutationResponseSchema,
		},
		errors: {},
	},
	deleteProjectDocumentationFile: {
		request: undefined,
		parameters: {
			path: deleteProjectDocumentationFilePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteProjectDocumentationFileMutationResponseSchema,
			default: deleteProjectDocumentationFileMutationResponseSchema,
		},
		errors: {},
	},
	getConfigurationDocumentTemplates: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getConfigurationDocumentTemplatesQueryResponseSchema,
			default: getConfigurationDocumentTemplatesQueryResponseSchema,
		},
		errors: {},
	},
	createConfigurationDocumentTemplate: {
		request: createConfigurationDocumentTemplateMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			201: createConfigurationDocumentTemplateMutationResponseSchema,
			default: createConfigurationDocumentTemplateMutationResponseSchema,
		},
		errors: {},
	},
	getConfigurationDocumentTemplate: {
		request: undefined,
		parameters: {
			path: getConfigurationDocumentTemplatePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getConfigurationDocumentTemplateQueryResponseSchema,
			default: getConfigurationDocumentTemplateQueryResponseSchema,
		},
		errors: {},
	},
	updateConfigurationDocumentTemplate: {
		request: updateConfigurationDocumentTemplateMutationRequestSchema,
		parameters: {
			path: updateConfigurationDocumentTemplatePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateConfigurationDocumentTemplateMutationResponseSchema,
			default: updateConfigurationDocumentTemplateMutationResponseSchema,
		},
		errors: {},
	},
	deleteConfigurationDocumentTemplate: {
		request: undefined,
		parameters: {
			path: deleteConfigurationDocumentTemplatePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteConfigurationDocumentTemplateMutationResponseSchema,
			default: deleteConfigurationDocumentTemplateMutationResponseSchema,
		},
		errors: {},
	},
	getProjectAgreementsOptions: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getProjectAgreementsOptionsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getProjectAgreementsOptionsQueryResponseSchema,
			default: getProjectAgreementsOptionsQueryResponseSchema,
		},
		errors: {},
	},
	getProjectAgreements: {
		request: undefined,
		parameters: {
			path: getProjectAgreementsPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getProjectAgreementsQueryResponseSchema,
			default: getProjectAgreementsQueryResponseSchema,
		},
		errors: {},
	},
	createProjectAgreement: {
		request: createProjectAgreementMutationRequestSchema,
		parameters: {
			path: createProjectAgreementPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createProjectAgreementMutationResponseSchema,
			default: createProjectAgreementMutationResponseSchema,
		},
		errors: {},
	},
	getProjectAgreement: {
		request: undefined,
		parameters: {
			path: getProjectAgreementPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getProjectAgreementQueryResponseSchema,
			default: getProjectAgreementQueryResponseSchema,
		},
		errors: {},
	},
	updateProjectAgreement: {
		request: updateProjectAgreementMutationRequestSchema,
		parameters: {
			path: updateProjectAgreementPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateProjectAgreementMutationResponseSchema,
			default: updateProjectAgreementMutationResponseSchema,
		},
		errors: {},
	},
	deleteProjectAgreement: {
		request: undefined,
		parameters: {
			path: deleteProjectAgreementPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteProjectAgreementMutationResponseSchema,
			default: deleteProjectAgreementMutationResponseSchema,
		},
		errors: {},
	},
	generateProjectAgreementDocument: {
		request: undefined,
		parameters: {
			path: generateProjectAgreementDocumentPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: generateProjectAgreementDocumentMutationResponseSchema,
			default: generateProjectAgreementDocumentMutationResponseSchema,
		},
		errors: {},
	},
	getProjectSpecificationLineOptions: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getProjectSpecificationLineOptionsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getProjectSpecificationLineOptionsQueryResponseSchema,
			default: getProjectSpecificationLineOptionsQueryResponseSchema,
		},
		errors: {},
	},
	getProjectSpecificationLines: {
		request: undefined,
		parameters: {
			path: getProjectSpecificationLinesPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getProjectSpecificationLinesQueryResponseSchema,
			default: getProjectSpecificationLinesQueryResponseSchema,
		},
		errors: {},
	},
	createProjectSpecificationLine: {
		request: createProjectSpecificationLineMutationRequestSchema,
		parameters: {
			path: createProjectSpecificationLinePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createProjectSpecificationLineMutationResponseSchema,
			default: createProjectSpecificationLineMutationResponseSchema,
		},
		errors: {},
	},
	getProjectSpecificationLine: {
		request: undefined,
		parameters: {
			path: getProjectSpecificationLinePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getProjectSpecificationLineQueryResponseSchema,
			default: getProjectSpecificationLineQueryResponseSchema,
		},
		errors: {},
	},
	createProjectSpecificationLines: {
		request: createProjectSpecificationLinesMutationRequestSchema,
		parameters: {
			path: createProjectSpecificationLinesPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createProjectSpecificationLinesMutationResponseSchema,
			default: createProjectSpecificationLinesMutationResponseSchema,
		},
		errors: {},
	},
	handleProjectSpecificationLines: {
		request: handleProjectSpecificationLinesMutationRequestSchema,
		parameters: {
			path: handleProjectSpecificationLinesPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: handleProjectSpecificationLinesMutationResponseSchema,
			default: handleProjectSpecificationLinesMutationResponseSchema,
		},
		errors: {},
	},
	reorderProjectSpecificationLines: {
		request: reorderProjectSpecificationLinesMutationRequestSchema,
		parameters: {
			path: reorderProjectSpecificationLinesPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: reorderProjectSpecificationLinesMutationResponseSchema,
			default: reorderProjectSpecificationLinesMutationResponseSchema,
		},
		errors: {},
	},
	importSpecification: {
		request: undefined,
		parameters: {
			path: importSpecificationPathParamsSchema,
			query: importSpecificationQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: importSpecificationMutationResponseSchema,
			default: importSpecificationMutationResponseSchema,
		},
		errors: {},
	},
	exportSpecification: {
		request: undefined,
		parameters: {
			path: exportSpecificationPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: exportSpecificationMutationResponseSchema,
			default: exportSpecificationMutationResponseSchema,
		},
		errors: {},
	},
	updateProjectSpecificationLine: {
		request: updateProjectSpecificationLineMutationRequestSchema,
		parameters: {
			path: updateProjectSpecificationLinePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateProjectSpecificationLineMutationResponseSchema,
			default: updateProjectSpecificationLineMutationResponseSchema,
		},
		errors: {},
	},
	deleteProjectSpecificationLine: {
		request: undefined,
		parameters: {
			path: deleteProjectSpecificationLinePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteProjectSpecificationLineMutationResponseSchema,
			default: deleteProjectSpecificationLineMutationResponseSchema,
		},
		errors: {},
	},
	getProjectAgreementOnSpecificationLines: {
		request: undefined,
		parameters: {
			path: getProjectAgreementOnSpecificationLinesPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getProjectAgreementOnSpecificationLinesQueryResponseSchema,
			default: getProjectAgreementOnSpecificationLinesQueryResponseSchema,
		},
		errors: {},
	},
	createProjectAgreementOnSpecificationLine: {
		request: createProjectAgreementOnSpecificationLineMutationRequestSchema,
		parameters: {
			path: createProjectAgreementOnSpecificationLinePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createProjectAgreementOnSpecificationLineMutationResponseSchema,
			default: createProjectAgreementOnSpecificationLineMutationResponseSchema,
		},
		errors: {},
	},
	getProjectAgreementOnSpecificationLine: {
		request: undefined,
		parameters: {
			path: getProjectAgreementOnSpecificationLinePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getProjectAgreementOnSpecificationLineQueryResponseSchema,
			default: getProjectAgreementOnSpecificationLineQueryResponseSchema,
		},
		errors: {},
	},
	updateProjectAgreementOnSpecificationLine: {
		request: updateProjectAgreementOnSpecificationLineMutationRequestSchema,
		parameters: {
			path: updateProjectAgreementOnSpecificationLinePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateProjectAgreementOnSpecificationLineMutationResponseSchema,
			default: updateProjectAgreementOnSpecificationLineMutationResponseSchema,
		},
		errors: {},
	},
	deleteProjectAgreementOnSpecificationLine: {
		request: undefined,
		parameters: {
			path: deleteProjectAgreementOnSpecificationLinePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteProjectAgreementOnSpecificationLineMutationResponseSchema,
			default: deleteProjectAgreementOnSpecificationLineMutationResponseSchema,
		},
		errors: {},
	},
	getProjectSpecificationSections: {
		request: undefined,
		parameters: {
			path: getProjectSpecificationSectionsPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getProjectSpecificationSectionsQueryResponseSchema,
			default: getProjectSpecificationSectionsQueryResponseSchema,
		},
		errors: {},
	},
	createProjectSpecificationSection: {
		request: createProjectSpecificationSectionMutationRequestSchema,
		parameters: {
			path: createProjectSpecificationSectionPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createProjectSpecificationSectionMutationResponseSchema,
			default: createProjectSpecificationSectionMutationResponseSchema,
		},
		errors: {},
	},
	createProjectSpecificationSections: {
		request: createProjectSpecificationSectionsMutationRequestSchema,
		parameters: {
			path: createProjectSpecificationSectionsPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createProjectSpecificationSectionsMutationResponseSchema,
			default: createProjectSpecificationSectionsMutationResponseSchema,
		},
		errors: {},
	},
	handleProjectSpecificationSections: {
		request: handleProjectSpecificationSectionsMutationRequestSchema,
		parameters: {
			path: handleProjectSpecificationSectionsPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: handleProjectSpecificationSectionsMutationResponseSchema,
			default: handleProjectSpecificationSectionsMutationResponseSchema,
		},
		errors: {},
	},
	reorderProjectSpecificationSections: {
		request: reorderProjectSpecificationSectionsMutationRequestSchema,
		parameters: {
			path: reorderProjectSpecificationSectionsPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: reorderProjectSpecificationSectionsMutationResponseSchema,
			default: reorderProjectSpecificationSectionsMutationResponseSchema,
		},
		errors: {},
	},
	updateProjectSpecificationSection: {
		request: updateProjectSpecificationSectionMutationRequestSchema,
		parameters: {
			path: updateProjectSpecificationSectionPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateProjectSpecificationSectionMutationResponseSchema,
			default: updateProjectSpecificationSectionMutationResponseSchema,
		},
		errors: {},
	},
	deleteProjectSpecificationSection: {
		request: undefined,
		parameters: {
			path: deleteProjectSpecificationSectionPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteProjectSpecificationSectionMutationResponseSchema,
			default: deleteProjectSpecificationSectionMutationResponseSchema,
		},
		errors: {},
	},
	getArchitecturalProjectOptions: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getArchitecturalProjectOptionsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getArchitecturalProjectOptionsQueryResponseSchema,
			default: getArchitecturalProjectOptionsQueryResponseSchema,
		},
		errors: {},
	},
	getArchitecturalProjects: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getArchitecturalProjectsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getArchitecturalProjectsQueryResponseSchema,
			default: getArchitecturalProjectsQueryResponseSchema,
		},
		errors: {},
	},
	createArchitecturalProject: {
		request: createArchitecturalProjectMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createArchitecturalProjectMutationResponseSchema,
			default: createArchitecturalProjectMutationResponseSchema,
		},
		errors: {},
	},
	getArchitecturalProject: {
		request: undefined,
		parameters: {
			path: getArchitecturalProjectPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getArchitecturalProjectQueryResponseSchema,
			default: getArchitecturalProjectQueryResponseSchema,
		},
		errors: {},
	},
	updateArchitecturalProject: {
		request: updateArchitecturalProjectMutationRequestSchema,
		parameters: {
			path: updateArchitecturalProjectPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateArchitecturalProjectMutationResponseSchema,
			default: updateArchitecturalProjectMutationResponseSchema,
		},
		errors: {},
	},
	deleteArchitecturalProject: {
		request: undefined,
		parameters: {
			path: deleteArchitecturalProjectPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteArchitecturalProjectMutationResponseSchema,
			default: deleteArchitecturalProjectMutationResponseSchema,
		},
		errors: {},
	},
	reorderArchitecturalProjects: {
		request: reorderArchitecturalProjectsMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: reorderArchitecturalProjectsMutationResponseSchema,
			default: reorderArchitecturalProjectsMutationResponseSchema,
		},
		errors: {},
	},
	unlinkArchitecturalProject: {
		request: unlinkArchitecturalProjectMutationRequestSchema,
		parameters: {
			path: unlinkArchitecturalProjectPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: unlinkArchitecturalProjectMutationResponseSchema,
			default: unlinkArchitecturalProjectMutationResponseSchema,
		},
		errors: {},
	},
	linkArchitecturalProject: {
		request: linkArchitecturalProjectMutationRequestSchema,
		parameters: {
			path: linkArchitecturalProjectPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: linkArchitecturalProjectMutationResponseSchema,
			default: linkArchitecturalProjectMutationResponseSchema,
		},
		errors: {},
	},
	getLabelsOnArchitecturalProject: {
		request: undefined,
		parameters: {
			path: getLabelsOnArchitecturalProjectPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getLabelsOnArchitecturalProjectQueryResponseSchema,
			default: getLabelsOnArchitecturalProjectQueryResponseSchema,
		},
		errors: {},
	},
	setLabelsOnArchitecturalProject: {
		request: setLabelsOnArchitecturalProjectMutationRequestSchema,
		parameters: {
			path: setLabelsOnArchitecturalProjectPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: setLabelsOnArchitecturalProjectMutationResponseSchema,
			default: setLabelsOnArchitecturalProjectMutationResponseSchema,
		},
		errors: {},
	},
	generateArchitecturalProjectContract: {
		request: undefined,
		parameters: {
			path: generateArchitecturalProjectContractPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: generateArchitecturalProjectContractMutationResponseSchema,
			default: generateArchitecturalProjectContractMutationResponseSchema,
		},
		errors: {},
	},
	deleteLabelOnArchitecturalProject: {
		request: undefined,
		parameters: {
			path: deleteLabelOnArchitecturalProjectPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteLabelOnArchitecturalProjectMutationResponseSchema,
			default: deleteLabelOnArchitecturalProjectMutationResponseSchema,
		},
		errors: {},
	},
	getArchitecturalProjectMembers: {
		request: undefined,
		parameters: {
			path: getArchitecturalProjectMembersPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getArchitecturalProjectMembersQueryResponseSchema,
			default: getArchitecturalProjectMembersQueryResponseSchema,
		},
		errors: {},
	},
	createArchitecturalProjectMember: {
		request: createArchitecturalProjectMemberMutationRequestSchema,
		parameters: {
			path: createArchitecturalProjectMemberPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createArchitecturalProjectMemberMutationResponseSchema,
			default: createArchitecturalProjectMemberMutationResponseSchema,
		},
		errors: {},
	},
	getArchitecturalProjectMember: {
		request: undefined,
		parameters: {
			path: getArchitecturalProjectMemberPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getArchitecturalProjectMemberQueryResponseSchema,
			default: getArchitecturalProjectMemberQueryResponseSchema,
		},
		errors: {},
	},
	updateArchitecturalProjectMember: {
		request: updateArchitecturalProjectMemberMutationRequestSchema,
		parameters: {
			path: updateArchitecturalProjectMemberPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateArchitecturalProjectMemberMutationResponseSchema,
			default: updateArchitecturalProjectMemberMutationResponseSchema,
		},
		errors: {},
	},
	deleteArchitecturalProjectMember: {
		request: undefined,
		parameters: {
			path: deleteArchitecturalProjectMemberPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteArchitecturalProjectMemberMutationResponseSchema,
			default: deleteArchitecturalProjectMemberMutationResponseSchema,
		},
		errors: {},
	},
	downloadAttachmentsAsZip: {
		request: undefined,
		parameters: {
			path: undefined,
			query: downloadAttachmentsAsZipQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: downloadAttachmentsAsZipQueryResponseSchema,
			default: downloadAttachmentsAsZipQueryResponseSchema,
		},
		errors: {},
	},
	getAttachments: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getAttachmentsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getAttachmentsQueryResponseSchema,
			default: getAttachmentsQueryResponseSchema,
		},
		errors: {},
	},
	createAttachment: {
		request: createAttachmentMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createAttachmentMutationResponseSchema,
			default: createAttachmentMutationResponseSchema,
		},
		errors: {},
	},
	getAttachment: {
		request: undefined,
		parameters: {
			path: getAttachmentPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getAttachmentQueryResponseSchema,
			default: getAttachmentQueryResponseSchema,
		},
		errors: {},
	},
	updateAttachment: {
		request: updateAttachmentMutationRequestSchema,
		parameters: {
			path: updateAttachmentPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateAttachmentMutationResponseSchema,
			default: updateAttachmentMutationResponseSchema,
		},
		errors: {},
	},
	deleteAttachment: {
		request: undefined,
		parameters: {
			path: deleteAttachmentPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteAttachmentMutationResponseSchema,
			default: deleteAttachmentMutationResponseSchema,
		},
		errors: {},
	},
	createAttachments: {
		request: createAttachmentsMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createAttachmentsMutationResponseSchema,
			default: createAttachmentsMutationResponseSchema,
		},
		errors: {},
	},
	getAuditTrails: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getAuditTrailsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getAuditTrailsQueryResponseSchema,
			default: getAuditTrailsQueryResponseSchema,
		},
		errors: {},
	},
	getSupplyOrderItems: {
		request: undefined,
		parameters: {
			path: getSupplyOrderItemsPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getSupplyOrderItemsQueryResponseSchema,
			default: getSupplyOrderItemsQueryResponseSchema,
		},
		errors: {},
	},
	createSupplyOrderItem: {
		request: createSupplyOrderItemMutationRequestSchema,
		parameters: {
			path: createSupplyOrderItemPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createSupplyOrderItemMutationResponseSchema,
			default: createSupplyOrderItemMutationResponseSchema,
		},
		errors: {},
	},
	getSupplyOrderItem: {
		request: undefined,
		parameters: {
			path: getSupplyOrderItemPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getSupplyOrderItemQueryResponseSchema,
			default: getSupplyOrderItemQueryResponseSchema,
		},
		errors: {},
	},
	updateSupplyOrderItem: {
		request: updateSupplyOrderItemMutationRequestSchema,
		parameters: {
			path: updateSupplyOrderItemPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateSupplyOrderItemMutationResponseSchema,
			default: updateSupplyOrderItemMutationResponseSchema,
		},
		errors: {},
	},
	deleteSupplyOrderItem: {
		request: undefined,
		parameters: {
			path: deleteSupplyOrderItemPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteSupplyOrderItemMutationResponseSchema,
			default: deleteSupplyOrderItemMutationResponseSchema,
		},
		errors: {},
	},
	getSupplyOrdersOptions: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getSupplyOrdersOptionsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getSupplyOrdersOptionsQueryResponseSchema,
			default: getSupplyOrdersOptionsQueryResponseSchema,
		},
		errors: {},
	},
	getSupplyOrders: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getSupplyOrdersQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getSupplyOrdersQueryResponseSchema,
			default: getSupplyOrdersQueryResponseSchema,
		},
		errors: {},
	},
	createSupplyOrder: {
		request: createSupplyOrderMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createSupplyOrderMutationResponseSchema,
			default: createSupplyOrderMutationResponseSchema,
		},
		errors: {},
	},
	getSupplyOrderDeliveriesCount: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getSupplyOrderDeliveriesCountQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getSupplyOrderDeliveriesCountQueryResponseSchema,
			default: getSupplyOrderDeliveriesCountQueryResponseSchema,
		},
		errors: {},
	},
	getSupplyOrderDeliveryEvents: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getSupplyOrderDeliveryEventsQueryResponseSchema,
			default: getSupplyOrderDeliveryEventsQueryResponseSchema,
		},
		errors: {},
	},
	getSupplyOrder: {
		request: undefined,
		parameters: {
			path: getSupplyOrderPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getSupplyOrderQueryResponseSchema,
			default: getSupplyOrderQueryResponseSchema,
		},
		errors: {},
	},
	updateSupplyOrder: {
		request: updateSupplyOrderMutationRequestSchema,
		parameters: {
			path: updateSupplyOrderPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateSupplyOrderMutationResponseSchema,
			default: updateSupplyOrderMutationResponseSchema,
		},
		errors: {},
	},
	deleteSupplyOrder: {
		request: undefined,
		parameters: {
			path: deleteSupplyOrderPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteSupplyOrderMutationResponseSchema,
			default: deleteSupplyOrderMutationResponseSchema,
		},
		errors: {},
	},
	getSupplyRequestsOptions: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getSupplyRequestsOptionsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getSupplyRequestsOptionsQueryResponseSchema,
			default: getSupplyRequestsOptionsQueryResponseSchema,
		},
		errors: {},
	},
	getSupplyRequests: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getSupplyRequestsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getSupplyRequestsQueryResponseSchema,
			default: getSupplyRequestsQueryResponseSchema,
		},
		errors: {},
	},
	createSupplyRequest: {
		request: createSupplyRequestMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createSupplyRequestMutationResponseSchema,
			default: createSupplyRequestMutationResponseSchema,
		},
		errors: {},
	},
	getSupplyRequest: {
		request: undefined,
		parameters: {
			path: getSupplyRequestPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getSupplyRequestQueryResponseSchema,
			default: getSupplyRequestQueryResponseSchema,
		},
		errors: {},
	},
	updateSupplyRequest: {
		request: updateSupplyRequestMutationRequestSchema,
		parameters: {
			path: updateSupplyRequestPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateSupplyRequestMutationResponseSchema,
			default: updateSupplyRequestMutationResponseSchema,
		},
		errors: {},
	},
	deleteSupplyRequest: {
		request: undefined,
		parameters: {
			path: deleteSupplyRequestPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteSupplyRequestMutationResponseSchema,
			default: deleteSupplyRequestMutationResponseSchema,
		},
		errors: {},
	},
	getWorkActItems: {
		request: undefined,
		parameters: {
			path: getWorkActItemsPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getWorkActItemsQueryResponseSchema,
			default: getWorkActItemsQueryResponseSchema,
		},
		errors: {},
	},
	createWorkActItem: {
		request: createWorkActItemMutationRequestSchema,
		parameters: {
			path: createWorkActItemPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createWorkActItemMutationResponseSchema,
			default: createWorkActItemMutationResponseSchema,
		},
		errors: {},
	},
	getWorkActItem: {
		request: undefined,
		parameters: {
			path: getWorkActItemPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getWorkActItemQueryResponseSchema,
			default: getWorkActItemQueryResponseSchema,
		},
		errors: {},
	},
	updateWorkActItem: {
		request: updateWorkActItemMutationRequestSchema,
		parameters: {
			path: updateWorkActItemPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateWorkActItemMutationResponseSchema,
			default: updateWorkActItemMutationResponseSchema,
		},
		errors: {},
	},
	deleteWorkActItem: {
		request: undefined,
		parameters: {
			path: deleteWorkActItemPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteWorkActItemMutationResponseSchema,
			default: deleteWorkActItemMutationResponseSchema,
		},
		errors: {},
	},
	getWorkActsOptions: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getWorkActsOptionsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getWorkActsOptionsQueryResponseSchema,
			default: getWorkActsOptionsQueryResponseSchema,
		},
		errors: {},
	},
	getWorkActs: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getWorkActsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getWorkActsQueryResponseSchema,
			default: getWorkActsQueryResponseSchema,
		},
		errors: {},
	},
	createWorkAct: {
		request: createWorkActMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createWorkActMutationResponseSchema,
			default: createWorkActMutationResponseSchema,
		},
		errors: {},
	},
	getWorkAct: {
		request: undefined,
		parameters: {
			path: getWorkActPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getWorkActQueryResponseSchema,
			default: getWorkActQueryResponseSchema,
		},
		errors: {},
	},
	updateWorkAct: {
		request: updateWorkActMutationRequestSchema,
		parameters: {
			path: updateWorkActPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateWorkActMutationResponseSchema,
			default: updateWorkActMutationResponseSchema,
		},
		errors: {},
	},
	deleteWorkAct: {
		request: undefined,
		parameters: {
			path: deleteWorkActPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteWorkActMutationResponseSchema,
			default: deleteWorkActMutationResponseSchema,
		},
		errors: {},
	},
	getContactsOptions: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getContactsOptionsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getContactsOptionsQueryResponseSchema,
			default: getContactsOptionsQueryResponseSchema,
		},
		errors: {},
	},
	getContacts: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getContactsQueryResponseSchema,
			default: getContactsQueryResponseSchema,
		},
		errors: {},
	},
	createContact: {
		request: createContactMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createContactMutationResponseSchema,
			default: createContactMutationResponseSchema,
		},
		errors: {},
	},
	getContact: {
		request: undefined,
		parameters: {
			path: getContactPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getContactQueryResponseSchema,
			default: getContactQueryResponseSchema,
		},
		errors: {},
	},
	updateContact: {
		request: updateContactMutationRequestSchema,
		parameters: {
			path: updateContactPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateContactMutationResponseSchema,
			default: updateContactMutationResponseSchema,
		},
		errors: {},
	},
	deleteContact: {
		request: undefined,
		parameters: {
			path: deleteContactPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteContactMutationResponseSchema,
			default: deleteContactMutationResponseSchema,
		},
		errors: {},
	},
	getContactSocialNetworks: {
		request: undefined,
		parameters: {
			path: getContactSocialNetworksPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getContactSocialNetworksQueryResponseSchema,
			default: getContactSocialNetworksQueryResponseSchema,
		},
		errors: {},
	},
	createContactSocialNetwork: {
		request: createContactSocialNetworkMutationRequestSchema,
		parameters: {
			path: createContactSocialNetworkPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createContactSocialNetworkMutationResponseSchema,
			default: createContactSocialNetworkMutationResponseSchema,
		},
		errors: {},
	},
	getContactSocialNetwork: {
		request: undefined,
		parameters: {
			path: getContactSocialNetworkPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getContactSocialNetworkQueryResponseSchema,
			default: getContactSocialNetworkQueryResponseSchema,
		},
		errors: {},
	},
	updateContactSocialNetwork: {
		request: updateContactSocialNetworkMutationRequestSchema,
		parameters: {
			path: updateContactSocialNetworkPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateContactSocialNetworkMutationResponseSchema,
			default: updateContactSocialNetworkMutationResponseSchema,
		},
		errors: {},
	},
	deleteContactSocialNetwork: {
		request: undefined,
		parameters: {
			path: deleteContactSocialNetworkPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteContactSocialNetworkMutationResponseSchema,
			default: deleteContactSocialNetworkMutationResponseSchema,
		},
		errors: {},
	},
	getCounterpartyOptions: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getCounterpartyOptionsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getCounterpartyOptionsQueryResponseSchema,
			default: getCounterpartyOptionsQueryResponseSchema,
		},
		errors: {},
	},
	getCounterparties: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getCounterpartiesQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getCounterpartiesQueryResponseSchema,
			default: getCounterpartiesQueryResponseSchema,
		},
		errors: {},
	},
	createCounterparty: {
		request: createCounterpartyMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createCounterpartyMutationResponseSchema,
			default: createCounterpartyMutationResponseSchema,
		},
		errors: {},
	},
	getCounterparty: {
		request: undefined,
		parameters: {
			path: getCounterpartyPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getCounterpartyQueryResponseSchema,
			default: getCounterpartyQueryResponseSchema,
		},
		errors: {},
	},
	updateCounterparty: {
		request: updateCounterpartyMutationRequestSchema,
		parameters: {
			path: updateCounterpartyPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateCounterpartyMutationResponseSchema,
			default: updateCounterpartyMutationResponseSchema,
		},
		errors: {},
	},
	deleteCounterparty: {
		request: undefined,
		parameters: {
			path: deleteCounterpartyPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteCounterpartyMutationResponseSchema,
			default: deleteCounterpartyMutationResponseSchema,
		},
		errors: {},
	},
	getCounterpartyContacts: {
		request: undefined,
		parameters: {
			path: getCounterpartyContactsPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getCounterpartyContactsQueryResponseSchema,
			default: getCounterpartyContactsQueryResponseSchema,
		},
		errors: {},
	},
	createCounterpartyContact: {
		request: createCounterpartyContactMutationRequestSchema,
		parameters: {
			path: createCounterpartyContactPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createCounterpartyContactMutationResponseSchema,
			default: createCounterpartyContactMutationResponseSchema,
		},
		errors: {},
	},
	getCounterpartyContact: {
		request: undefined,
		parameters: {
			path: getCounterpartyContactPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getCounterpartyContactQueryResponseSchema,
			default: getCounterpartyContactQueryResponseSchema,
		},
		errors: {},
	},
	updateCounterpartyContact: {
		request: updateCounterpartyContactMutationRequestSchema,
		parameters: {
			path: updateCounterpartyContactPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateCounterpartyContactMutationResponseSchema,
			default: updateCounterpartyContactMutationResponseSchema,
		},
		errors: {},
	},
	deleteCounterpartyContact: {
		request: undefined,
		parameters: {
			path: deleteCounterpartyContactPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteCounterpartyContactMutationResponseSchema,
			default: deleteCounterpartyContactMutationResponseSchema,
		},
		errors: {},
	},
	getCashFlowReport: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getCashFlowReportQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getCashFlowReportQueryResponseSchema,
			default: getCashFlowReportQueryResponseSchema,
		},
		errors: {},
	},
	getPnLReport: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getPnLReportQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getPnLReportQueryResponseSchema,
			default: getPnLReportQueryResponseSchema,
		},
		errors: {},
	},
	getPnLReportByProject: {
		request: undefined,
		parameters: {
			path: getPnLReportByProjectPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getPnLReportByProjectQueryResponseSchema,
			default: getPnLReportByProjectQueryResponseSchema,
		},
		errors: {},
	},
	getIncomes: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getIncomesQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getIncomesQueryResponseSchema,
			default: getIncomesQueryResponseSchema,
		},
		errors: {},
	},
	getOutcomes: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getOutcomesQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getOutcomesQueryResponseSchema,
			default: getOutcomesQueryResponseSchema,
		},
		errors: {},
	},
	getBalance: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getBalanceQueryResponseSchema,
			default: getBalanceQueryResponseSchema,
		},
		errors: {},
	},
	getProjectLabels: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getProjectLabelsQueryResponseSchema,
			default: getProjectLabelsQueryResponseSchema,
		},
		errors: {},
	},
	createProjectLabel: {
		request: createProjectLabelMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createProjectLabelMutationResponseSchema,
			default: createProjectLabelMutationResponseSchema,
		},
		errors: {},
	},
	updateProjectLabel: {
		request: updateProjectLabelMutationRequestSchema,
		parameters: {
			path: updateProjectLabelPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateProjectLabelMutationResponseSchema,
			default: updateProjectLabelMutationResponseSchema,
		},
		errors: {},
	},
	deleteProjectLabel: {
		request: undefined,
		parameters: {
			path: deleteProjectLabelPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteProjectLabelMutationResponseSchema,
			default: deleteProjectLabelMutationResponseSchema,
		},
		errors: {},
	},
	getProjectStageChecklistItems: {
		request: undefined,
		parameters: {
			path: getProjectStageChecklistItemsPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getProjectStageChecklistItemsQueryResponseSchema,
			default: getProjectStageChecklistItemsQueryResponseSchema,
		},
		errors: {},
	},
	createProjectStageChecklistItem: {
		request: createProjectStageChecklistItemMutationRequestSchema,
		parameters: {
			path: createProjectStageChecklistItemPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createProjectStageChecklistItemMutationResponseSchema,
			default: createProjectStageChecklistItemMutationResponseSchema,
		},
		errors: {},
	},
	updateProjectStageChecklistItem: {
		request: updateProjectStageChecklistItemMutationRequestSchema,
		parameters: {
			path: updateProjectStageChecklistItemPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateProjectStageChecklistItemMutationResponseSchema,
			default: updateProjectStageChecklistItemMutationResponseSchema,
		},
		errors: {},
	},
	deleteProjectStageChecklistItem: {
		request: undefined,
		parameters: {
			path: deleteProjectStageChecklistItemPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteProjectStageChecklistItemMutationResponseSchema,
			default: deleteProjectStageChecklistItemMutationResponseSchema,
		},
		errors: {},
	},
	reorderProjectStageChecklists: {
		request: reorderProjectStageChecklistsMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: reorderProjectStageChecklistsMutationResponseSchema,
			default: reorderProjectStageChecklistsMutationResponseSchema,
		},
		errors: {},
	},
	getProjectContacts: {
		request: undefined,
		parameters: {
			path: getProjectContactsPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getProjectContactsQueryResponseSchema,
			default: getProjectContactsQueryResponseSchema,
		},
		errors: {},
	},
	createProjectContacts: {
		request: createProjectContactsMutationRequestSchema,
		parameters: {
			path: createProjectContactsPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createProjectContactsMutationResponseSchema,
			default: createProjectContactsMutationResponseSchema,
		},
		errors: {},
	},
	getProjectContact: {
		request: undefined,
		parameters: {
			path: getProjectContactPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getProjectContactQueryResponseSchema,
			default: getProjectContactQueryResponseSchema,
		},
		errors: {},
	},
	updateProjectContact: {
		request: updateProjectContactMutationRequestSchema,
		parameters: {
			path: updateProjectContactPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateProjectContactMutationResponseSchema,
			default: updateProjectContactMutationResponseSchema,
		},
		errors: {},
	},
	deleteProjectContact: {
		request: undefined,
		parameters: {
			path: deleteProjectContactPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteProjectContactMutationResponseSchema,
			default: deleteProjectContactMutationResponseSchema,
		},
		errors: {},
	},
	getProjectMembers: {
		request: undefined,
		parameters: {
			path: getProjectMembersPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getProjectMembersQueryResponseSchema,
			default: getProjectMembersQueryResponseSchema,
		},
		errors: {},
	},
	createProjectMember: {
		request: createProjectMemberMutationRequestSchema,
		parameters: {
			path: createProjectMemberPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createProjectMemberMutationResponseSchema,
			default: createProjectMemberMutationResponseSchema,
		},
		errors: {},
	},
	getProjectMember: {
		request: undefined,
		parameters: {
			path: getProjectMemberPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getProjectMemberQueryResponseSchema,
			default: getProjectMemberQueryResponseSchema,
		},
		errors: {},
	},
	deleteProjectMember: {
		request: undefined,
		parameters: {
			path: deleteProjectMemberPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteProjectMemberMutationResponseSchema,
			default: deleteProjectMemberMutationResponseSchema,
		},
		errors: {},
	},
	getProjectWorkChecklistItems: {
		request: undefined,
		parameters: {
			path: getProjectWorkChecklistItemsPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getProjectWorkChecklistItemsQueryResponseSchema,
			default: getProjectWorkChecklistItemsQueryResponseSchema,
		},
		errors: {},
	},
	createProjectWorkChecklistItem: {
		request: createProjectWorkChecklistItemMutationRequestSchema,
		parameters: {
			path: createProjectWorkChecklistItemPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createProjectWorkChecklistItemMutationResponseSchema,
			default: createProjectWorkChecklistItemMutationResponseSchema,
		},
		errors: {},
	},
	updateProjectWorkChecklistItem: {
		request: updateProjectWorkChecklistItemMutationRequestSchema,
		parameters: {
			path: updateProjectWorkChecklistItemPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateProjectWorkChecklistItemMutationResponseSchema,
			default: updateProjectWorkChecklistItemMutationResponseSchema,
		},
		errors: {},
	},
	deleteProjectWorkChecklistItem: {
		request: undefined,
		parameters: {
			path: deleteProjectWorkChecklistItemPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteProjectWorkChecklistItemMutationResponseSchema,
			default: deleteProjectWorkChecklistItemMutationResponseSchema,
		},
		errors: {},
	},
	reorderProjectWorkChecklists: {
		request: reorderProjectWorkChecklistsMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: reorderProjectWorkChecklistsMutationResponseSchema,
			default: reorderProjectWorkChecklistsMutationResponseSchema,
		},
		errors: {},
	},
	getProjectIssues: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getProjectIssuesQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getProjectIssuesQueryResponseSchema,
			default: getProjectIssuesQueryResponseSchema,
		},
		errors: {},
	},
	getProjectIssue: {
		request: undefined,
		parameters: {
			path: getProjectIssuePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getProjectIssueQueryResponseSchema,
			default: getProjectIssueQueryResponseSchema,
		},
		errors: {},
	},
	updateProjectIssue: {
		request: updateProjectIssueMutationRequestSchema,
		parameters: {
			path: updateProjectIssuePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateProjectIssueMutationResponseSchema,
			default: updateProjectIssueMutationResponseSchema,
		},
		errors: {},
	},
	deleteProjectIssue: {
		request: undefined,
		parameters: {
			path: deleteProjectIssuePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteProjectIssueMutationResponseSchema,
			default: deleteProjectIssueMutationResponseSchema,
		},
		errors: {},
	},
	createProjectIssue: {
		request: createProjectIssueMutationRequestSchema,
		parameters: {
			path: createProjectIssuePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createProjectIssueMutationResponseSchema,
			default: createProjectIssueMutationResponseSchema,
		},
		errors: {},
	},
	getResourceSuppliers: {
		request: undefined,
		parameters: {
			path: getResourceSuppliersPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getResourceSuppliersQueryResponseSchema,
			default: getResourceSuppliersQueryResponseSchema,
		},
		errors: {},
	},
	createResourceSupplier: {
		request: createResourceSupplierMutationRequestSchema,
		parameters: {
			path: createResourceSupplierPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createResourceSupplierMutationResponseSchema,
			default: createResourceSupplierMutationResponseSchema,
		},
		errors: {},
	},
	getResourceSupplier: {
		request: undefined,
		parameters: {
			path: getResourceSupplierPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getResourceSupplierQueryResponseSchema,
			default: getResourceSupplierQueryResponseSchema,
		},
		errors: {},
	},
	updateResourceSupplier: {
		request: updateResourceSupplierMutationRequestSchema,
		parameters: {
			path: updateResourceSupplierPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateResourceSupplierMutationResponseSchema,
			default: updateResourceSupplierMutationResponseSchema,
		},
		errors: {},
	},
	deleteResourceSupplier: {
		request: undefined,
		parameters: {
			path: deleteResourceSupplierPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteResourceSupplierMutationResponseSchema,
			default: deleteResourceSupplierMutationResponseSchema,
		},
		errors: {},
	},
	getResourcesOptions: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getResourcesOptionsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getResourcesOptionsQueryResponseSchema,
			default: getResourcesOptionsQueryResponseSchema,
		},
		errors: {},
	},
	getResources: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getResourcesQueryResponseSchema,
			default: getResourcesQueryResponseSchema,
		},
		errors: {},
	},
	createResource: {
		request: createResourceMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createResourceMutationResponseSchema,
			default: createResourceMutationResponseSchema,
		},
		errors: {},
	},
	getResource: {
		request: undefined,
		parameters: {
			path: getResourcePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getResourceQueryResponseSchema,
			default: getResourceQueryResponseSchema,
		},
		errors: {},
	},
	updateResource: {
		request: updateResourceMutationRequestSchema,
		parameters: {
			path: updateResourcePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateResourceMutationResponseSchema,
			default: updateResourceMutationResponseSchema,
		},
		errors: {},
	},
	deleteResource: {
		request: undefined,
		parameters: {
			path: deleteResourcePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteResourceMutationResponseSchema,
			default: deleteResourceMutationResponseSchema,
		},
		errors: {},
	},
	getStageWorks: {
		request: undefined,
		parameters: {
			path: getStageWorksPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getStageWorksQueryResponseSchema,
			default: getStageWorksQueryResponseSchema,
		},
		errors: {},
	},
	createStageWork: {
		request: createStageWorkMutationRequestSchema,
		parameters: {
			path: createStageWorkPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createStageWorkMutationResponseSchema,
			default: createStageWorkMutationResponseSchema,
		},
		errors: {},
	},
	getStageWork: {
		request: undefined,
		parameters: {
			path: getStageWorkPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getStageWorkQueryResponseSchema,
			default: getStageWorkQueryResponseSchema,
		},
		errors: {},
	},
	updateStageWork: {
		request: updateStageWorkMutationRequestSchema,
		parameters: {
			path: updateStageWorkPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateStageWorkMutationResponseSchema,
			default: updateStageWorkMutationResponseSchema,
		},
		errors: {},
	},
	deleteStageWork: {
		request: undefined,
		parameters: {
			path: deleteStageWorkPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteStageWorkMutationResponseSchema,
			default: deleteStageWorkMutationResponseSchema,
		},
		errors: {},
	},
	getStagesOptions: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getStagesOptionsQueryResponseSchema,
			default: getStagesOptionsQueryResponseSchema,
		},
		errors: {},
	},
	getStages: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getStagesQueryResponseSchema,
			default: getStagesQueryResponseSchema,
		},
		errors: {},
	},
	createStage: {
		request: createStageMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createStageMutationResponseSchema,
			default: createStageMutationResponseSchema,
		},
		errors: {},
	},
	getStage: {
		request: undefined,
		parameters: {
			path: getStagePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getStageQueryResponseSchema,
			default: getStageQueryResponseSchema,
		},
		errors: {},
	},
	updateStage: {
		request: updateStageMutationRequestSchema,
		parameters: {
			path: updateStagePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateStageMutationResponseSchema,
			default: updateStageMutationResponseSchema,
		},
		errors: {},
	},
	deleteStage: {
		request: undefined,
		parameters: {
			path: deleteStagePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteStageMutationResponseSchema,
			default: deleteStageMutationResponseSchema,
		},
		errors: {},
	},
	getFiles: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getFilesQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getFilesQueryResponseSchema,
			default: getFilesQueryResponseSchema,
		},
		errors: {},
	},
	createFile: {
		request: createFileMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createFileMutationResponseSchema,
			default: createFileMutationResponseSchema,
		},
		errors: {},
	},
	getFile: {
		request: undefined,
		parameters: {
			path: getFilePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getFileQueryResponseSchema,
			default: getFileQueryResponseSchema,
		},
		errors: {},
	},
	updateFile: {
		request: updateFileMutationRequestSchema,
		parameters: {
			path: updateFilePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateFileMutationResponseSchema,
			default: updateFileMutationResponseSchema,
		},
		errors: {},
	},
	deleteFile: {
		request: undefined,
		parameters: {
			path: deleteFilePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteFileMutationResponseSchema,
			default: deleteFileMutationResponseSchema,
		},
		errors: {},
	},
	createFiles: {
		request: createFilesMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createFilesMutationResponseSchema,
			default: createFilesMutationResponseSchema,
		},
		errors: {},
	},
	updateFiles: {
		request: updateFilesMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateFilesMutationResponseSchema,
			default: updateFilesMutationResponseSchema,
		},
		errors: {},
	},
	deleteFiles: {
		request: deleteFilesMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteFilesMutationResponseSchema,
			default: deleteFilesMutationResponseSchema,
		},
		errors: {},
	},
	copyFile: {
		request: copyFileMutationRequestSchema,
		parameters: {
			path: copyFilePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: copyFileMutationResponseSchema,
			default: copyFileMutationResponseSchema,
		},
		errors: {},
	},
	createFileVersion: {
		request: createFileVersionMutationRequestSchema,
		parameters: {
			path: createFileVersionPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createFileVersionMutationResponseSchema,
			default: createFileVersionMutationResponseSchema,
		},
		errors: {},
	},
	getFolders: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getFoldersQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getFoldersQueryResponseSchema,
			default: getFoldersQueryResponseSchema,
		},
		errors: {},
	},
	createFolder: {
		request: createFolderMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createFolderMutationResponseSchema,
			default: createFolderMutationResponseSchema,
		},
		errors: {},
	},
	generateFolderArchive: {
		request: undefined,
		parameters: {
			path: generateFolderArchivePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: generateFolderArchiveQueryResponseSchema,
			default: generateFolderArchiveQueryResponseSchema,
		},
		errors: {},
	},
	getFolder: {
		request: undefined,
		parameters: {
			path: getFolderPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getFolderQueryResponseSchema,
			default: getFolderQueryResponseSchema,
		},
		errors: {},
	},
	updateFolder: {
		request: updateFolderMutationRequestSchema,
		parameters: {
			path: updateFolderPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateFolderMutationResponseSchema,
			default: updateFolderMutationResponseSchema,
		},
		errors: {},
	},
	deleteFolder: {
		request: undefined,
		parameters: {
			path: deleteFolderPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteFolderMutationResponseSchema,
			default: deleteFolderMutationResponseSchema,
		},
		errors: {},
	},
	copyFolder: {
		request: copyFolderMutationRequestSchema,
		parameters: {
			path: copyFolderPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: copyFolderMutationResponseSchema,
			default: copyFolderMutationResponseSchema,
		},
		errors: {},
	},
	updateFolders: {
		request: updateFoldersMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateFoldersMutationResponseSchema,
			default: updateFoldersMutationResponseSchema,
		},
		errors: {},
	},
	deleteFolders: {
		request: deleteFoldersMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteFoldersMutationResponseSchema,
			default: deleteFoldersMutationResponseSchema,
		},
		errors: {},
	},
	viewStorageObject: {
		request: undefined,
		parameters: {
			path: viewStorageObjectPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: viewStorageObjectQueryResponseSchema,
			default: viewStorageObjectQueryResponseSchema,
		},
		errors: {},
	},
	uploadFile: {
		request: uploadFileMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: uploadFileMutationResponseSchema,
			default: uploadFileMutationResponseSchema,
		},
		errors: {},
	},
	getStorageItems: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getStorageItemsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getStorageItemsQueryResponseSchema,
			default: getStorageItemsQueryResponseSchema,
		},
		errors: {},
	},
	getAllStorageItems: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getAllStorageItemsQueryResponseSchema,
			default: getAllStorageItemsQueryResponseSchema,
		},
		errors: {},
	},
	reorderStorageItems: {
		request: reorderStorageItemsMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			201: reorderStorageItemsMutationResponseSchema,
			default: reorderStorageItemsMutationResponseSchema,
		},
		errors: {},
	},
	getTrashObjects: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getTrashObjectsQueryResponseSchema,
			default: getTrashObjectsQueryResponseSchema,
		},
		errors: {},
	},
	getStorageObjectBySHA256: {
		request: undefined,
		parameters: {
			path: getStorageObjectBySha256PathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getStorageObjectBySha256QueryResponseSchema,
			default: getStorageObjectBySha256QueryResponseSchema,
		},
		errors: {},
	},
	getTotalSize: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getTotalSizeQueryResponseSchema,
			default: getTotalSizeQueryResponseSchema,
		},
		errors: {},
	},
	getStorageObjects: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getStorageObjectsQueryResponseSchema,
			default: getStorageObjectsQueryResponseSchema,
		},
		errors: {},
	},
	getStorageObject: {
		request: undefined,
		parameters: {
			path: getStorageObjectPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getStorageObjectQueryResponseSchema,
			default: getStorageObjectQueryResponseSchema,
		},
		errors: {},
	},
	deleteStorageObject: {
		request: undefined,
		parameters: {
			path: deleteStorageObjectPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteStorageObjectMutationResponseSchema,
			default: deleteStorageObjectMutationResponseSchema,
		},
		errors: {},
	},
	createChecklistItem: {
		request: createChecklistItemMutationRequestSchema,
		parameters: {
			path: createChecklistItemPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createChecklistItemMutationResponseSchema,
			default: createChecklistItemMutationResponseSchema,
		},
		errors: {},
	},
	updateChecklistItem: {
		request: updateChecklistItemMutationRequestSchema,
		parameters: {
			path: updateChecklistItemPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateChecklistItemMutationResponseSchema,
			default: updateChecklistItemMutationResponseSchema,
		},
		errors: {},
	},
	deleteChecklistItem: {
		request: undefined,
		parameters: {
			path: deleteChecklistItemPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteChecklistItemMutationResponseSchema,
			default: deleteChecklistItemMutationResponseSchema,
		},
		errors: {},
	},
	createTaskChecklist: {
		request: createTaskChecklistMutationRequestSchema,
		parameters: {
			path: createTaskChecklistPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createTaskChecklistMutationResponseSchema,
			default: createTaskChecklistMutationResponseSchema,
		},
		errors: {},
	},
	updateTaskChecklist: {
		request: updateTaskChecklistMutationRequestSchema,
		parameters: {
			path: updateTaskChecklistPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateTaskChecklistMutationResponseSchema,
			default: updateTaskChecklistMutationResponseSchema,
		},
		errors: {},
	},
	deleteTaskChecklist: {
		request: undefined,
		parameters: {
			path: deleteTaskChecklistPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteTaskChecklistMutationResponseSchema,
			default: deleteTaskChecklistMutationResponseSchema,
		},
		errors: {},
	},
	getTaskLabels: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getTaskLabelsQueryResponseSchema,
			default: getTaskLabelsQueryResponseSchema,
		},
		errors: {},
	},
	createTaskLabel: {
		request: createTaskLabelMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createTaskLabelMutationResponseSchema,
			default: createTaskLabelMutationResponseSchema,
		},
		errors: {},
	},
	updateTaskLabel: {
		request: updateTaskLabelMutationRequestSchema,
		parameters: {
			path: updateTaskLabelPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateTaskLabelMutationResponseSchema,
			default: updateTaskLabelMutationResponseSchema,
		},
		errors: {},
	},
	deleteTaskLabel: {
		request: undefined,
		parameters: {
			path: deleteTaskLabelPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteTaskLabelMutationResponseSchema,
			default: deleteTaskLabelMutationResponseSchema,
		},
		errors: {},
	},
	getWorkResources: {
		request: undefined,
		parameters: {
			path: getWorkResourcesPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getWorkResourcesQueryResponseSchema,
			default: getWorkResourcesQueryResponseSchema,
		},
		errors: {},
	},
	createWorkResource: {
		request: createWorkResourceMutationRequestSchema,
		parameters: {
			path: createWorkResourcePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createWorkResourceMutationResponseSchema,
			default: createWorkResourceMutationResponseSchema,
		},
		errors: {},
	},
	getWorkResource: {
		request: undefined,
		parameters: {
			path: getWorkResourcePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getWorkResourceQueryResponseSchema,
			default: getWorkResourceQueryResponseSchema,
		},
		errors: {},
	},
	updateWorkResource: {
		request: updateWorkResourceMutationRequestSchema,
		parameters: {
			path: updateWorkResourcePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateWorkResourceMutationResponseSchema,
			default: updateWorkResourceMutationResponseSchema,
		},
		errors: {},
	},
	deleteWorkResource: {
		request: undefined,
		parameters: {
			path: deleteWorkResourcePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteWorkResourceMutationResponseSchema,
			default: deleteWorkResourceMutationResponseSchema,
		},
		errors: {},
	},
	getWorkSubcontractors: {
		request: undefined,
		parameters: {
			path: getWorkSubcontractorsPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getWorkSubcontractorsQueryResponseSchema,
			default: getWorkSubcontractorsQueryResponseSchema,
		},
		errors: {},
	},
	createWorkSubcontractor: {
		request: createWorkSubcontractorMutationRequestSchema,
		parameters: {
			path: createWorkSubcontractorPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createWorkSubcontractorMutationResponseSchema,
			default: createWorkSubcontractorMutationResponseSchema,
		},
		errors: {},
	},
	getSubcontractorOnWork: {
		request: undefined,
		parameters: {
			path: getSubcontractorOnWorkPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getSubcontractorOnWorkQueryResponseSchema,
			default: getSubcontractorOnWorkQueryResponseSchema,
		},
		errors: {},
	},
	updateWorkSubcontractor: {
		request: updateWorkSubcontractorMutationRequestSchema,
		parameters: {
			path: updateWorkSubcontractorPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateWorkSubcontractorMutationResponseSchema,
			default: updateWorkSubcontractorMutationResponseSchema,
		},
		errors: {},
	},
	deleteWorkSubcontractor: {
		request: undefined,
		parameters: {
			path: deleteWorkSubcontractorPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteWorkSubcontractorMutationResponseSchema,
			default: deleteWorkSubcontractorMutationResponseSchema,
		},
		errors: {},
	},
	getWorksOptions: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getWorksOptionsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getWorksOptionsQueryResponseSchema,
			default: getWorksOptionsQueryResponseSchema,
		},
		errors: {},
	},
	getWorks: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getWorksQueryResponseSchema,
			default: getWorksQueryResponseSchema,
		},
		errors: {},
	},
	createWork: {
		request: createWorkMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createWorkMutationResponseSchema,
			default: createWorkMutationResponseSchema,
		},
		errors: {},
	},
	getWork: {
		request: undefined,
		parameters: {
			path: getWorkPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getWorkQueryResponseSchema,
			default: getWorkQueryResponseSchema,
		},
		errors: {},
	},
	updateWork: {
		request: updateWorkMutationRequestSchema,
		parameters: {
			path: updateWorkPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateWorkMutationResponseSchema,
			default: updateWorkMutationResponseSchema,
		},
		errors: {},
	},
	deleteWork: {
		request: undefined,
		parameters: {
			path: deleteWorkPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteWorkMutationResponseSchema,
			default: deleteWorkMutationResponseSchema,
		},
		errors: {},
	},
	getComments: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getCommentsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getCommentsQueryResponseSchema,
			default: getCommentsQueryResponseSchema,
		},
		errors: {},
	},
	createComment: {
		request: createCommentMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createCommentMutationResponseSchema,
			default: createCommentMutationResponseSchema,
		},
		errors: {},
	},
	getComment: {
		request: undefined,
		parameters: {
			path: getCommentPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getCommentQueryResponseSchema,
			default: getCommentQueryResponseSchema,
		},
		errors: {},
	},
	updateComment: {
		request: updateCommentMutationRequestSchema,
		parameters: {
			path: updateCommentPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateCommentMutationResponseSchema,
			default: updateCommentMutationResponseSchema,
		},
		errors: {},
	},
	deleteComment: {
		request: undefined,
		parameters: {
			path: deleteCommentPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteCommentMutationResponseSchema,
			default: deleteCommentMutationResponseSchema,
		},
		errors: {},
	},
	getSettings: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getSettingsQueryResponseSchema,
			default: getSettingsQueryResponseSchema,
		},
		errors: {},
	},
	getSetting: {
		request: undefined,
		parameters: {
			path: getSettingPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getSettingQueryResponseSchema,
			default: getSettingQueryResponseSchema,
		},
		errors: {},
	},
	setSettingValue: {
		request: setSettingValueMutationRequestSchema,
		parameters: {
			path: setSettingValuePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: setSettingValueMutationResponseSchema,
			default: setSettingValueMutationResponseSchema,
		},
		errors: {},
	},
	getUnitMeasuresOptions: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getUnitMeasuresOptionsQueryResponseSchema,
			default: getUnitMeasuresOptionsQueryResponseSchema,
		},
		errors: {},
	},
	getUnitMeasures: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getUnitMeasuresQueryResponseSchema,
			default: getUnitMeasuresQueryResponseSchema,
		},
		errors: {},
	},
	createUnitMeasure: {
		request: createUnitMeasureMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			201: createUnitMeasureMutationResponseSchema,
			default: createUnitMeasureMutationResponseSchema,
		},
		errors: {},
	},
	getUnitMeasure: {
		request: undefined,
		parameters: {
			path: getUnitMeasurePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getUnitMeasureQueryResponseSchema,
			default: getUnitMeasureQueryResponseSchema,
		},
		errors: {},
	},
	updateUnitMeasure: {
		request: updateUnitMeasureMutationRequestSchema,
		parameters: {
			path: updateUnitMeasurePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateUnitMeasureMutationResponseSchema,
			default: updateUnitMeasureMutationResponseSchema,
		},
		errors: {},
	},
	deleteUnitMeasure: {
		request: undefined,
		parameters: {
			path: deleteUnitMeasurePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteUnitMeasureMutationResponseSchema,
			default: deleteUnitMeasureMutationResponseSchema,
		},
		errors: {},
	},
	getUsersOptions: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getUsersOptionsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getUsersOptionsQueryResponseSchema,
			default: getUsersOptionsQueryResponseSchema,
		},
		errors: {},
	},
	getUsers: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getUsersQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getUsersQueryResponseSchema,
			default: getUsersQueryResponseSchema,
		},
		errors: {},
	},
	createUser: {
		request: createUserMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			201: createUserMutationResponseSchema,
			default: createUserMutationResponseSchema,
		},
		errors: {},
	},
	getUser: {
		request: undefined,
		parameters: {
			path: getUserPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getUserQueryResponseSchema,
			default: getUserQueryResponseSchema,
		},
		errors: {},
	},
	updateUser: {
		request: updateUserMutationRequestSchema,
		parameters: {
			path: updateUserPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateUserMutationResponseSchema,
			default: updateUserMutationResponseSchema,
		},
		errors: {},
	},
	deleteUser: {
		request: undefined,
		parameters: {
			path: deleteUserPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteUserMutationResponseSchema,
			default: deleteUserMutationResponseSchema,
		},
		errors: {},
	},
	changePassword: {
		request: changePasswordMutationRequestSchema,
		parameters: {
			path: changePasswordPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: changePasswordMutationResponseSchema,
			400: changePassword400Schema,
			403: changePassword403Schema,
			default: changePasswordMutationResponseSchema,
		},
		errors: {
			400: changePassword400Schema,
			403: changePassword403Schema,
		},
	},
	deletePassword: {
		request: undefined,
		parameters: {
			path: deletePasswordPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deletePasswordMutationResponseSchema,
			default: deletePasswordMutationResponseSchema,
		},
		errors: {},
	},
	getCompanyLegalEntityOptions: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getCompanyLegalEntityOptionsQueryResponseSchema,
			default: getCompanyLegalEntityOptionsQueryResponseSchema,
		},
		errors: {},
	},
	getCompanyLegalEntities: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getCompanyLegalEntitiesQueryResponseSchema,
			default: getCompanyLegalEntitiesQueryResponseSchema,
		},
		errors: {},
	},
	createCompanyLegalEntity: {
		request: createCompanyLegalEntityMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			201: createCompanyLegalEntityMutationResponseSchema,
			default: createCompanyLegalEntityMutationResponseSchema,
		},
		errors: {},
	},
	getCompanyLegalEntity: {
		request: undefined,
		parameters: {
			path: getCompanyLegalEntityPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getCompanyLegalEntityQueryResponseSchema,
			default: getCompanyLegalEntityQueryResponseSchema,
		},
		errors: {},
	},
	updateCompanyLegalEntity: {
		request: updateCompanyLegalEntityMutationRequestSchema,
		parameters: {
			path: updateCompanyLegalEntityPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateCompanyLegalEntityMutationResponseSchema,
			default: updateCompanyLegalEntityMutationResponseSchema,
		},
		errors: {},
	},
	deleteCompanyLegalEntity: {
		request: undefined,
		parameters: {
			path: deleteCompanyLegalEntityPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteCompanyLegalEntityMutationResponseSchema,
			default: deleteCompanyLegalEntityMutationResponseSchema,
		},
		errors: {},
	},
	getPlanPaymentsOptions: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getPlanPaymentsOptionsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getPlanPaymentsOptionsQueryResponseSchema,
			default: getPlanPaymentsOptionsQueryResponseSchema,
		},
		errors: {},
	},
	getPlanPayments: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getPlanPaymentsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getPlanPaymentsQueryResponseSchema,
			default: getPlanPaymentsQueryResponseSchema,
		},
		errors: {},
	},
	createPlanPayment: {
		request: createPlanPaymentMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			201: createPlanPaymentMutationResponseSchema,
			default: createPlanPaymentMutationResponseSchema,
		},
		errors: {},
	},
	getPlanPayment: {
		request: undefined,
		parameters: {
			path: getPlanPaymentPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getPlanPaymentQueryResponseSchema,
			default: getPlanPaymentQueryResponseSchema,
		},
		errors: {},
	},
	updatePlanPayment: {
		request: updatePlanPaymentMutationRequestSchema,
		parameters: {
			path: updatePlanPaymentPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updatePlanPaymentMutationResponseSchema,
			default: updatePlanPaymentMutationResponseSchema,
		},
		errors: {},
	},
	deletePlanPayment: {
		request: undefined,
		parameters: {
			path: deletePlanPaymentPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deletePlanPaymentMutationResponseSchema,
			default: deletePlanPaymentMutationResponseSchema,
		},
		errors: {},
	},
	createPlanPayments: {
		request: createPlanPaymentsMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			201: createPlanPaymentsMutationResponseSchema,
			default: createPlanPaymentsMutationResponseSchema,
		},
		errors: {},
	},
	splitPlanPayment: {
		request: splitPlanPaymentMutationRequestSchema,
		parameters: {
			path: splitPlanPaymentPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			201: splitPlanPaymentMutationResponseSchema,
			default: splitPlanPaymentMutationResponseSchema,
		},
		errors: {},
	},
	getCashFlows: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getCashFlowsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getCashFlowsQueryResponseSchema,
			default: getCashFlowsQueryResponseSchema,
		},
		errors: {},
	},
	createCashFlow: {
		request: createCashFlowMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			201: createCashFlowMutationResponseSchema,
			default: createCashFlowMutationResponseSchema,
		},
		errors: {},
	},
	getCashFlow: {
		request: undefined,
		parameters: {
			path: getCashFlowPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getCashFlowQueryResponseSchema,
			default: getCashFlowQueryResponseSchema,
		},
		errors: {},
	},
	updateCashFlow: {
		request: updateCashFlowMutationRequestSchema,
		parameters: {
			path: updateCashFlowPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateCashFlowMutationResponseSchema,
			default: updateCashFlowMutationResponseSchema,
		},
		errors: {},
	},
	deleteCashFlow: {
		request: undefined,
		parameters: {
			path: deleteCashFlowPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteCashFlowMutationResponseSchema,
			default: deleteCashFlowMutationResponseSchema,
		},
		errors: {},
	},
	updateCashFlows: {
		request: updateCashFlowsMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateCashFlowsMutationResponseSchema,
			default: updateCashFlowsMutationResponseSchema,
		},
		errors: {},
	},
	getTransactionsOptions: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getTransactionsOptionsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getTransactionsOptionsQueryResponseSchema,
			default: getTransactionsOptionsQueryResponseSchema,
		},
		errors: {},
	},
	getTransactions: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getTransactionsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getTransactionsQueryResponseSchema,
			default: getTransactionsQueryResponseSchema,
		},
		errors: {},
	},
	createTransaction: {
		request: createTransactionMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			201: createTransactionMutationResponseSchema,
			default: createTransactionMutationResponseSchema,
		},
		errors: {},
	},
	getTransaction: {
		request: undefined,
		parameters: {
			path: getTransactionPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getTransactionQueryResponseSchema,
			default: getTransactionQueryResponseSchema,
		},
		errors: {},
	},
	updateTransaction: {
		request: updateTransactionMutationRequestSchema,
		parameters: {
			path: updateTransactionPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateTransactionMutationResponseSchema,
			default: updateTransactionMutationResponseSchema,
		},
		errors: {},
	},
	deleteTransaction: {
		request: undefined,
		parameters: {
			path: deleteTransactionPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteTransactionMutationResponseSchema,
			default: deleteTransactionMutationResponseSchema,
		},
		errors: {},
	},
	getFinancialAccountsOptions: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getFinancialAccountsOptionsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getFinancialAccountsOptionsQueryResponseSchema,
			default: getFinancialAccountsOptionsQueryResponseSchema,
		},
		errors: {},
	},
	getFinancialAccounts: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getFinancialAccountsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getFinancialAccountsQueryResponseSchema,
			default: getFinancialAccountsQueryResponseSchema,
		},
		errors: {},
	},
	createFinancialAccount: {
		request: createFinancialAccountMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: createFinancialAccountMutationResponseSchema,
			default: createFinancialAccountMutationResponseSchema,
		},
		errors: {},
	},
	getFinancialAccount: {
		request: undefined,
		parameters: {
			path: getFinancialAccountPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getFinancialAccountQueryResponseSchema,
			default: getFinancialAccountQueryResponseSchema,
		},
		errors: {},
	},
	updateFinancialAccount: {
		request: updateFinancialAccountMutationRequestSchema,
		parameters: {
			path: updateFinancialAccountPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateFinancialAccountMutationResponseSchema,
			default: updateFinancialAccountMutationResponseSchema,
		},
		errors: {},
	},
	deleteFinancialAccount: {
		request: undefined,
		parameters: {
			path: deleteFinancialAccountPathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteFinancialAccountMutationResponseSchema,
			default: deleteFinancialAccountMutationResponseSchema,
		},
		errors: {},
	},
	getFinancialArticlesOptions: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getFinancialArticlesOptionsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getFinancialArticlesOptionsQueryResponseSchema,
			default: getFinancialArticlesOptionsQueryResponseSchema,
		},
		errors: {},
	},
	getFinancialArticles: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getFinancialArticlesQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getFinancialArticlesQueryResponseSchema,
			default: getFinancialArticlesQueryResponseSchema,
		},
		errors: {},
	},
	createFinancialArticle: {
		request: createFinancialArticleMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			201: createFinancialArticleMutationResponseSchema,
			default: createFinancialArticleMutationResponseSchema,
		},
		errors: {},
	},
	getFinancialArticle: {
		request: undefined,
		parameters: {
			path: getFinancialArticlePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getFinancialArticleQueryResponseSchema,
			default: getFinancialArticleQueryResponseSchema,
		},
		errors: {},
	},
	updateFinancialArticle: {
		request: updateFinancialArticleMutationRequestSchema,
		parameters: {
			path: updateFinancialArticlePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateFinancialArticleMutationResponseSchema,
			default: updateFinancialArticleMutationResponseSchema,
		},
		errors: {},
	},
	deleteFinancialArticle: {
		request: undefined,
		parameters: {
			path: deleteFinancialArticlePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteFinancialArticleMutationResponseSchema,
			default: deleteFinancialArticleMutationResponseSchema,
		},
		errors: {},
	},
	reorderFinancialArticles: {
		request: reorderFinancialArticlesMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: reorderFinancialArticlesMutationResponseSchema,
			default: reorderFinancialArticlesMutationResponseSchema,
		},
		errors: {},
	},
	getPaymentStagesOptions: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getPaymentStagesOptionsQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getPaymentStagesOptionsQueryResponseSchema,
			default: getPaymentStagesOptionsQueryResponseSchema,
		},
		errors: {},
	},
	getPaymentStages: {
		request: undefined,
		parameters: {
			path: undefined,
			query: getPaymentStagesQueryParamsSchema,
			header: undefined,
		},
		responses: {
			200: getPaymentStagesQueryResponseSchema,
			default: getPaymentStagesQueryResponseSchema,
		},
		errors: {},
	},
	createPaymentStage: {
		request: createPaymentStageMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			201: createPaymentStageMutationResponseSchema,
			default: createPaymentStageMutationResponseSchema,
		},
		errors: {},
	},
	getPaymentStage: {
		request: undefined,
		parameters: {
			path: getPaymentStagePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getPaymentStageQueryResponseSchema,
			default: getPaymentStageQueryResponseSchema,
		},
		errors: {},
	},
	updatePaymentStage: {
		request: updatePaymentStageMutationRequestSchema,
		parameters: {
			path: updatePaymentStagePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updatePaymentStageMutationResponseSchema,
			default: updatePaymentStageMutationResponseSchema,
		},
		errors: {},
	},
	deletePaymentStage: {
		request: undefined,
		parameters: {
			path: deletePaymentStagePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deletePaymentStageMutationResponseSchema,
			default: deletePaymentStageMutationResponseSchema,
		},
		errors: {},
	},
	createPaymentStages: {
		request: createPaymentStagesMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			201: createPaymentStagesMutationResponseSchema,
			default: createPaymentStagesMutationResponseSchema,
		},
		errors: {},
	},
	getServices: {
		request: undefined,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getServicesQueryResponseSchema,
			default: getServicesQueryResponseSchema,
		},
		errors: {},
	},
	createService: {
		request: createServiceMutationRequestSchema,
		parameters: {
			path: undefined,
			query: undefined,
			header: undefined,
		},
		responses: {
			201: createServiceMutationResponseSchema,
			default: createServiceMutationResponseSchema,
		},
		errors: {},
	},
	getService: {
		request: undefined,
		parameters: {
			path: getServicePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: getServiceQueryResponseSchema,
			default: getServiceQueryResponseSchema,
		},
		errors: {},
	},
	updateService: {
		request: updateServiceMutationRequestSchema,
		parameters: {
			path: updateServicePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: updateServiceMutationResponseSchema,
			default: updateServiceMutationResponseSchema,
		},
		errors: {},
	},
	deleteService: {
		request: undefined,
		parameters: {
			path: deleteServicePathParamsSchema,
			query: undefined,
			header: undefined,
		},
		responses: {
			200: deleteServiceMutationResponseSchema,
			default: deleteServiceMutationResponseSchema,
		},
		errors: {},
	},
} as const;
export const paths = {
	'/api/health': {
		get: operations.health,
	},
	'/api/auth/sign-in': {
		post: operations.signIn,
	},
	'/api/auth/sign-out': {
		post: operations.signOut,
	},
	'/api/oauth/{provider}/authorize': {
		get: operations.oAuthAuthorize,
	},
	'/api/oauth/{provider}/callback': {
		get: operations.oAuthCallback,
	},
	'/api/oauth/accounts': {
		get: operations.getOAuthAccounts,
	},
	'/api/oauth/accounts/{provider}': {
		get: operations.linkOAuthAccount,
	},
	'/api/oauth/accounts/{provider}/callback': {
		get: operations.linkOAuthAccountCallback,
	},
	'/api/oauth/accounts/{providerId}/{providerUserId}': {
		delete: operations.unlinkOAuthAccount,
	},
	'/api/sessions': {
		get: operations.getSessions,
	},
	'/api/sessions/current': {
		get: operations.getCurrentSession,
	},
	'/api/sessions/{id}/revoke': {
		post: operations.revokeSession,
	},
	'/api/sessions/revoke-all': {
		post: operations.revokeAllSessions,
	},
	'/api/notifications': {
		get: operations.getNotifications,
	},
	'/api/notifications/has-unread': {
		get: operations.hasUnreadNotifications,
	},
	'/api/notifications/{id}': {
		get: operations.getNotification,
		patch: operations.updateNotification,
		delete: operations.deleteNotification,
	},
	'/api/notifications/archive-all': {
		post: operations.archiveAllNotifications,
	},
	'/api/tasks/options': {
		get: operations.getTasksOptions,
	},
	'/api/tasks': {
		get: operations.getTasks,
		post: operations.createTask,
	},
	'/api/tasks/stats': {
		get: operations.getTasksStats,
	},
	'/api/tasks/{id}': {
		get: operations.getTask,
		patch: operations.updateTask,
		post: operations.delegateTask,
		delete: operations.deleteTask,
	},
	'/api/tasks/{id}/title': {
		get: operations.getTaskTitle,
	},
	'/api/tasks/reorder': {
		patch: operations.reorderTasks,
	},
	'/api/tasks/from-comment/{commentId}': {
		post: operations.createTaskFromComment,
	},
	'/api/tasks/bulk/update': {
		patch: operations.updateTasks,
	},
	'/api/tasks/{id}/reject': {
		post: operations.rejectTask,
	},
	'/api/tasks/tasks/{taskId}/labels': {
		get: operations.getLabelsOnTask,
		put: operations.setLabelsOnTask,
	},
	'/api/tasks/{taskId}/labels/{labelId}': {
		delete: operations.deleteLabelOnTask,
	},
	'/api/tasks/bulk': {
		delete: operations.deleteTasks,
	},
	'/api/tasks/{taskId}/members': {
		get: operations.getTaskMembers,
		post: operations.createTaskMember,
	},
	'/api/tasks/{taskId}/members/{userId}': {
		patch: operations.updateTaskMember,
		delete: operations.deleteTaskMember,
	},
	'/api/tasks/members/bulk': {
		patch: operations.updateTaskMembers,
	},
	'/api/tasks/{id}/relations': {
		get: operations.getTaskEntities,
	},
	'/api/task-relations/bulk': {
		post: operations.createTasksEntity,
	},
	'/api/tasks/{taskId}/relations/{entityType}/{entityId}': {
		post: operations.createTaskEntity,
		delete: operations.deleteTaskEntity,
	},
	'/api/task-relations/{entityType}/{entityId}/reorder': {
		post: operations.reorderTaskEntities,
	},
	'/api/pusher/notifications/send': {
		post: operations.sendNotification,
	},
	'/api/telegram-notifications/push': {
		post: operations.sendPush,
	},
	'/api/projects/options': {
		get: operations.getProjectOptions,
	},
	'/api/projects': {
		get: operations.getProjects,
		post: operations.createProject,
	},
	'/api/projects/{id}': {
		get: operations.getProject,
		patch: operations.updateProject,
		delete: operations.deleteProject,
	},
	'/api/projects/{id}/title': {
		get: operations.getProjectTitle,
	},
	'/api/projects/{id}/additional-events': {
		get: operations.getProjectAdditionalEvents,
	},
	'/api/projects/{id}/folderId': {
		get: operations.getProjectFolderId,
	},
	'/api/projects/{id}/finances': {
		get: operations.getProjectFinances,
	},
	'/api/projects/finances/top-by-income': {
		get: operations.getTopProjectByIncome,
	},
	'/api/projects/finances/top-by-outcome': {
		get: operations.getTopProjectByOutcome,
	},
	'/api/projects/{id}/synchronize-unit-price': {
		post: operations.synchronizeUnitPricesByProject,
	},
	'/api/projects/{id}/in-progress-criteria': {
		get: operations.getProjectInProgressCriteria,
	},
	'/api/projects/reorder': {
		post: operations.reorderProjects,
	},
	'/api/projects/{id}/documents/generate': {
		post: operations.generateProjectContract,
	},
	'/api/projects/{projectId}/labels': {
		get: operations.getLabelsOnProject,
		put: operations.setLabelsOnProject,
	},
	'/api/projects/{projectId}/labels/{labelId}': {
		delete: operations.deleteLabelOnProject,
	},
	'/api/projects/{id}/gantt': {
		get: operations.getGanttData,
	},
	'/api/gantt-works/{id}': {
		patch: operations.updateGanttWork,
	},
	'/api/gantt-links': {
		post: operations.createGanttLink,
	},
	'/api/gantt-links/{source}/{target}': {
		delete: operations.deleteGanttLink,
	},
	'/api/project-media-files': {
		get: operations.getProjectMedia,
	},
	'/api/project-media-files/{entityType}/{entityId}/file/{fileId}': {
		get: operations.getProjectMediaFile,
	},
	'/api/project-media-files/{entityType}/{entityId}': {
		post: operations.createProjectMedia,
	},
	'/api/project-media-files/bulk': {
		post: operations.createProjectMediaBulk,
	},
	'/api/project-media-files/fromFile/{fileId}/create': {
		post: operations.createProjectMediaFromFile,
	},
	'/api/project-media-files/fromFile-bulk': {
		post: operations.createManyProjectMediaFromFile,
	},
	'/api/project-media-files/{id}': {
		patch: operations.updateProjectMedia,
		delete: operations.deleteProjectMedia,
	},
	'/api/project-reports/options': {
		get: operations.getProjectReportOptions,
	},
	'/api/project-reports': {
		get: operations.getProjectReports,
	},
	'/api/project-reports/{id}': {
		get: operations.getProjectReport,
		patch: operations.updateProjectReport,
		delete: operations.deleteProjectReport,
	},
	'/api/projects/{projectId}/reports': {
		post: operations.createProjectReport,
	},
	'/api/project-stages/options': {
		get: operations.getProjectStageOptions,
	},
	'/api/projects/{projectId}/stages': {
		get: operations.getProjectStages,
	},
	'/api/project-stages/{id}': {
		get: operations.getProjectStage,
		patch: operations.updateProjectStage,
		delete: operations.deleteProjectStage,
	},
	'/api/project/{projectId}/stages': {
		post: operations.createProjectStage,
	},
	'/api/project-stages/reorder': {
		patch: operations.reorderProjectStages,
	},
	'/api/project-works/options': {
		get: operations.getProjectWorkOptions,
	},
	'/api/project-works': {
		get: operations.getProjectWorks,
	},
	'/api/project-works/{id}': {
		get: operations.getProjectWork,
		patch: operations.updateProjectWork,
		delete: operations.deleteProjectWork,
	},
	'/api/project-stages/{stageId}/works': {
		post: operations.createProjectWork,
	},
	'/api/project-stages/{stageId}/works/{id}/swap': {
		post: operations.swapProjectWork,
	},
	'/api/project-works/reorder/bulk': {
		patch: operations.reorderProjectWorks,
	},
	'/api/project-works/{id}/unlink': {
		delete: operations.deleteProjectWorkDependency,
	},
	'/api/project-resources': {
		get: operations.getProjectResources,
	},
	'/api/project-resources/{id}': {
		get: operations.getProjectResource,
		patch: operations.updateProjectResource,
		delete: operations.deleteProjectResource,
	},
	'/api/project-works/{workId}/resources': {
		post: operations.createProjectResource,
	},
	'/api/projects/{projectId}/project-documentation': {
		get: operations.getProjectDocumentationFiles,
		post: operations.createProjectDocumentationFile,
	},
	'/api/project-documentation/{id}': {
		patch: operations.updateProjectDocumentationFile,
		delete: operations.deleteProjectDocumentationFile,
	},
	'/api/document-templates': {
		get: operations.getConfigurationDocumentTemplates,
		post: operations.createConfigurationDocumentTemplate,
	},
	'/api/document-templates/{id}': {
		get: operations.getConfigurationDocumentTemplate,
		patch: operations.updateConfigurationDocumentTemplate,
		delete: operations.deleteConfigurationDocumentTemplate,
	},
	'/api/projects/additional-agreements/options': {
		get: operations.getProjectAgreementsOptions,
	},
	'/api/projects/{projectId}/additional-agreements': {
		get: operations.getProjectAgreements,
		post: operations.createProjectAgreement,
	},
	'/api/project-additional-agreements/{id}': {
		get: operations.getProjectAgreement,
		patch: operations.updateProjectAgreement,
		delete: operations.deleteProjectAgreement,
	},
	'/api/projects-additional-agreements/{id}/documents/generate': {
		post: operations.generateProjectAgreementDocument,
	},
	'/api/project-specification-lines/options': {
		get: operations.getProjectSpecificationLineOptions,
	},
	'/api/projects/{projectId}/specification-lines': {
		get: operations.getProjectSpecificationLines,
		post: operations.createProjectSpecificationLine,
	},
	'/api/projects/{projectId}/specification-lines/{id}': {
		get: operations.getProjectSpecificationLine,
	},
	'/api/projects/{projectId}/specification-lines/bulk': {
		post: operations.createProjectSpecificationLines,
		patch: operations.handleProjectSpecificationLines,
	},
	'/api/projects/{projectId}/specification-lines/reorder': {
		patch: operations.reorderProjectSpecificationLines,
	},
	'/api/projects/{projectId}/specification-lines/import': {
		post: operations.importSpecification,
	},
	'/api/projects/{projectId}/specification-lines/export': {
		post: operations.exportSpecification,
	},
	'/api/project-specification-lines/{id}': {
		patch: operations.updateProjectSpecificationLine,
		delete: operations.deleteProjectSpecificationLine,
	},
	'/api/project-agreements/{agreementId}/specification-lines': {
		get: operations.getProjectAgreementOnSpecificationLines,
		post: operations.createProjectAgreementOnSpecificationLine,
	},
	'/api/project-agreements/{agreementId}/specification-lines/{lineId}': {
		get: operations.getProjectAgreementOnSpecificationLine,
		patch: operations.updateProjectAgreementOnSpecificationLine,
		delete: operations.deleteProjectAgreementOnSpecificationLine,
	},
	'/api/projects/{projectId}/specification-sections': {
		get: operations.getProjectSpecificationSections,
		post: operations.createProjectSpecificationSection,
	},
	'/api/projects/{projectId}/specification-sections/bulk': {
		post: operations.createProjectSpecificationSections,
		patch: operations.handleProjectSpecificationSections,
	},
	'/api/projects/{projectId}/specification-sections/reorder': {
		patch: operations.reorderProjectSpecificationSections,
	},
	'/api/project-specification-sections/{id}': {
		patch: operations.updateProjectSpecificationSection,
		delete: operations.deleteProjectSpecificationSection,
	},
	'/api/architectural-projects/options': {
		get: operations.getArchitecturalProjectOptions,
	},
	'/api/architectural-projects': {
		get: operations.getArchitecturalProjects,
		post: operations.createArchitecturalProject,
	},
	'/api/architectural-projects/{id}': {
		get: operations.getArchitecturalProject,
		patch: operations.updateArchitecturalProject,
		delete: operations.deleteArchitecturalProject,
	},
	'/api/architectural-projects/reorder': {
		post: operations.reorderArchitecturalProjects,
	},
	'/api/architectural-projects/{id}/unlink': {
		patch: operations.unlinkArchitecturalProject,
	},
	'/api/architectural-projects/{id}/link': {
		patch: operations.linkArchitecturalProject,
	},
	'/api/architectural-projects/{projectId}/labels': {
		get: operations.getLabelsOnArchitecturalProject,
		put: operations.setLabelsOnArchitecturalProject,
	},
	'/api/architectural-projects/{id}/documents/generate': {
		post: operations.generateArchitecturalProjectContract,
	},
	'/api/architectural-projects/{projectId}/labels/{labelId}': {
		delete: operations.deleteLabelOnArchitecturalProject,
	},
	'/api/architectural-projects/{projectId}/members': {
		get: operations.getArchitecturalProjectMembers,
		post: operations.createArchitecturalProjectMember,
	},
	'/api/architectural-projects/{projectId}/members/{userId}': {
		get: operations.getArchitecturalProjectMember,
		patch: operations.updateArchitecturalProjectMember,
		delete: operations.deleteArchitecturalProjectMember,
	},
	'/api/attachments/download-zip': {
		get: operations.downloadAttachmentsAsZip,
	},
	'/api/attachments': {
		get: operations.getAttachments,
		post: operations.createAttachment,
	},
	'/api/attachments/{id}': {
		get: operations.getAttachment,
		patch: operations.updateAttachment,
		delete: operations.deleteAttachment,
	},
	'/api/attachments/bulk': {
		post: operations.createAttachments,
	},
	'/api/audit-trails/audit-trails': {
		get: operations.getAuditTrails,
	},
	'/api/supply-orders/{id}/items': {
		get: operations.getSupplyOrderItems,
		post: operations.createSupplyOrderItem,
	},
	'/api/supply-order-items/{id}': {
		get: operations.getSupplyOrderItem,
		patch: operations.updateSupplyOrderItem,
		delete: operations.deleteSupplyOrderItem,
	},
	'/api/supply-orders/options': {
		get: operations.getSupplyOrdersOptions,
	},
	'/api/supply-orders': {
		get: operations.getSupplyOrders,
		post: operations.createSupplyOrder,
	},
	'/api/supply-orders/deliveries': {
		get: operations.getSupplyOrderDeliveriesCount,
	},
	'/api/supply-orders/events': {
		get: operations.getSupplyOrderDeliveryEvents,
	},
	'/api/supply-orders/{id}': {
		get: operations.getSupplyOrder,
		patch: operations.updateSupplyOrder,
		delete: operations.deleteSupplyOrder,
	},
	'/api/supply-requests/options': {
		get: operations.getSupplyRequestsOptions,
	},
	'/api/supply-requests': {
		get: operations.getSupplyRequests,
		post: operations.createSupplyRequest,
	},
	'/api/supply-requests/{id}': {
		get: operations.getSupplyRequest,
		patch: operations.updateSupplyRequest,
		delete: operations.deleteSupplyRequest,
	},
	'/api/work-acts/{id}/items': {
		get: operations.getWorkActItems,
		post: operations.createWorkActItem,
	},
	'/api/work-act-items/{id}': {
		get: operations.getWorkActItem,
		patch: operations.updateWorkActItem,
		delete: operations.deleteWorkActItem,
	},
	'/api/work-acts/options': {
		get: operations.getWorkActsOptions,
	},
	'/api/work-acts': {
		get: operations.getWorkActs,
		post: operations.createWorkAct,
	},
	'/api/work-acts/{id}': {
		get: operations.getWorkAct,
		patch: operations.updateWorkAct,
		delete: operations.deleteWorkAct,
	},
	'/api/contacts/options': {
		get: operations.getContactsOptions,
	},
	'/api/contacts': {
		get: operations.getContacts,
		post: operations.createContact,
	},
	'/api/contacts/{id}': {
		get: operations.getContact,
		patch: operations.updateContact,
		delete: operations.deleteContact,
	},
	'/api/contacts/{id}/social-networks': {
		get: operations.getContactSocialNetworks,
		post: operations.createContactSocialNetwork,
	},
	'/api/contact-social-networks/{id}': {
		get: operations.getContactSocialNetwork,
		patch: operations.updateContactSocialNetwork,
		delete: operations.deleteContactSocialNetwork,
	},
	'/api/counterparties/options': {
		get: operations.getCounterpartyOptions,
	},
	'/api/counterparties': {
		get: operations.getCounterparties,
		post: operations.createCounterparty,
	},
	'/api/counterparties/{id}': {
		get: operations.getCounterparty,
		patch: operations.updateCounterparty,
		delete: operations.deleteCounterparty,
	},
	'/api/counterparties/{counterpartyId}/contacts': {
		get: operations.getCounterpartyContacts,
		post: operations.createCounterpartyContact,
	},
	'/api/counterparties/{counterpartyId}/contacts/{contactId}': {
		get: operations.getCounterpartyContact,
		patch: operations.updateCounterpartyContact,
		delete: operations.deleteCounterpartyContact,
	},
	'/api/finances/cash-flows': {
		get: operations.getCashFlowReport,
	},
	'/api/finances/pnl-report': {
		get: operations.getPnLReport,
	},
	'/api/finances/pnl-report/{projectId}': {
		get: operations.getPnLReportByProject,
	},
	'/api/finances/incomes': {
		get: operations.getIncomes,
	},
	'/api/finances/outcomes': {
		get: operations.getOutcomes,
	},
	'/api/finances/balance': {
		get: operations.getBalance,
	},
	'/api/project-labels': {
		get: operations.getProjectLabels,
		post: operations.createProjectLabel,
	},
	'/api/project-labels/{id}': {
		patch: operations.updateProjectLabel,
		delete: operations.deleteProjectLabel,
	},
	'/api/project-stages/{stageId}/checklist-items': {
		get: operations.getProjectStageChecklistItems,
		post: operations.createProjectStageChecklistItem,
	},
	'/api/project-stage-checklist-items/{id}': {
		patch: operations.updateProjectStageChecklistItem,
		delete: operations.deleteProjectStageChecklistItem,
	},
	'/api/project-stage-checklist-items/reorder/bulk': {
		patch: operations.reorderProjectStageChecklists,
	},
	'/api/projects/{projectId}/contacts': {
		get: operations.getProjectContacts,
		post: operations.createProjectContacts,
	},
	'/api/projects/{projectId}/contacts/{contactId}': {
		get: operations.getProjectContact,
		patch: operations.updateProjectContact,
		delete: operations.deleteProjectContact,
	},
	'/api/projects/{projectId}/members': {
		get: operations.getProjectMembers,
		post: operations.createProjectMember,
	},
	'/api/projects/{projectId}/members/{userId}': {
		get: operations.getProjectMember,
		delete: operations.deleteProjectMember,
	},
	'/api/project-works/{workId}/checklist-items': {
		get: operations.getProjectWorkChecklistItems,
		post: operations.createProjectWorkChecklistItem,
	},
	'/api/project-work-checklist-items/{id}': {
		patch: operations.updateProjectWorkChecklistItem,
		delete: operations.deleteProjectWorkChecklistItem,
	},
	'/api/project-work-checklist-items/reorder/bulk': {
		patch: operations.reorderProjectWorkChecklists,
	},
	'/api/project-issues': {
		get: operations.getProjectIssues,
	},
	'/api/project-issues/{id}': {
		get: operations.getProjectIssue,
		patch: operations.updateProjectIssue,
		delete: operations.deleteProjectIssue,
	},
	'/api/project-works/{workId}/issues': {
		post: operations.createProjectIssue,
	},
	'/api/resources/{resourceId}/suppliers': {
		get: operations.getResourceSuppliers,
		post: operations.createResourceSupplier,
	},
	'/api/resources/{resourceId}/suppliers/{supplierId}': {
		get: operations.getResourceSupplier,
		patch: operations.updateResourceSupplier,
		delete: operations.deleteResourceSupplier,
	},
	'/api/resources/options': {
		get: operations.getResourcesOptions,
	},
	'/api/resources': {
		get: operations.getResources,
		post: operations.createResource,
	},
	'/api/resources/{id}': {
		get: operations.getResource,
		patch: operations.updateResource,
		delete: operations.deleteResource,
	},
	'/api/stages/{stageId}/works': {
		get: operations.getStageWorks,
		post: operations.createStageWork,
	},
	'/api/stages/{stageId}/works/{workId}': {
		get: operations.getStageWork,
		patch: operations.updateStageWork,
		delete: operations.deleteStageWork,
	},
	'/api/stages/options': {
		get: operations.getStagesOptions,
	},
	'/api/stages': {
		get: operations.getStages,
		post: operations.createStage,
	},
	'/api/stages/{id}': {
		get: operations.getStage,
		patch: operations.updateStage,
		delete: operations.deleteStage,
	},
	'/api/files': {
		get: operations.getFiles,
		post: operations.createFile,
	},
	'/api/files/{id}': {
		get: operations.getFile,
		patch: operations.updateFile,
		delete: operations.deleteFile,
	},
	'/api/files/bulk': {
		post: operations.createFiles,
		patch: operations.updateFiles,
		delete: operations.deleteFiles,
	},
	'/api/files/{id}/copy': {
		post: operations.copyFile,
	},
	'/api/files/{id}/version': {
		post: operations.createFileVersion,
	},
	'/api/folders': {
		get: operations.getFolders,
		post: operations.createFolder,
	},
	'/api/folders/{id}/download-zip': {
		get: operations.generateFolderArchive,
	},
	'/api/folders/{id}': {
		get: operations.getFolder,
		patch: operations.updateFolder,
		delete: operations.deleteFolder,
	},
	'/api/folders/{id}/copy': {
		post: operations.copyFolder,
	},
	'/api/folders/bulk': {
		patch: operations.updateFolders,
	},
	'/api/folders/bulk/delete': {
		delete: operations.deleteFolders,
	},
	'/api/storage/view/{id}': {
		get: operations.viewStorageObject,
	},
	'/api/storage/upload': {
		post: operations.uploadFile,
	},
	'/api/storage': {
		get: operations.getStorageItems,
	},
	'/api/storage/all-items': {
		get: operations.getAllStorageItems,
	},
	'/api/storage/reorder': {
		post: operations.reorderStorageItems,
	},
	'/api/storage/trash-items': {
		get: operations.getTrashObjects,
	},
	'/api/storage/objects-by-hash/{hash}': {
		get: operations.getStorageObjectBySHA256,
	},
	'/api/storage/size': {
		get: operations.getTotalSize,
	},
	'/api/storage/objects': {
		get: operations.getStorageObjects,
	},
	'/api/storage/objects/{id}': {
		get: operations.getStorageObject,
		delete: operations.deleteStorageObject,
	},
	'/api/task-checklists/{checklistId}/items': {
		post: operations.createChecklistItem,
	},
	'/api/task-checklist-items/{id}': {
		patch: operations.updateChecklistItem,
		delete: operations.deleteChecklistItem,
	},
	'/api/tasks/{id}/checklists': {
		post: operations.createTaskChecklist,
	},
	'/api/task-checklists/{id}': {
		patch: operations.updateTaskChecklist,
		delete: operations.deleteTaskChecklist,
	},
	'/api/task-labels': {
		get: operations.getTaskLabels,
		post: operations.createTaskLabel,
	},
	'/api/task-labels/{id}': {
		patch: operations.updateTaskLabel,
		delete: operations.deleteTaskLabel,
	},
	'/api/works/{workId}/resources': {
		get: operations.getWorkResources,
		post: operations.createWorkResource,
	},
	'/api/works/{workId}/resources/{resourceId}': {
		get: operations.getWorkResource,
		patch: operations.updateWorkResource,
		delete: operations.deleteWorkResource,
	},
	'/api/works/{workId}/subcontractors': {
		get: operations.getWorkSubcontractors,
		post: operations.createWorkSubcontractor,
	},
	'/api/works/{workId}/subcontractors/{subcontractorId}': {
		get: operations.getSubcontractorOnWork,
		patch: operations.updateWorkSubcontractor,
		delete: operations.deleteWorkSubcontractor,
	},
	'/api/works/options': {
		get: operations.getWorksOptions,
	},
	'/api/works': {
		get: operations.getWorks,
		post: operations.createWork,
	},
	'/api/works/{id}': {
		get: operations.getWork,
		patch: operations.updateWork,
		delete: operations.deleteWork,
	},
	'/api/comments': {
		get: operations.getComments,
		post: operations.createComment,
	},
	'/api/comments/{id}': {
		get: operations.getComment,
		patch: operations.updateComment,
		delete: operations.deleteComment,
	},
	'/api/settings': {
		get: operations.getSettings,
	},
	'/api/settings/{key}': {
		get: operations.getSetting,
		put: operations.setSettingValue,
	},
	'/api/unit-measures/options': {
		get: operations.getUnitMeasuresOptions,
	},
	'/api/unit-measures': {
		get: operations.getUnitMeasures,
		post: operations.createUnitMeasure,
	},
	'/api/unit-measures/{id}': {
		get: operations.getUnitMeasure,
		patch: operations.updateUnitMeasure,
		delete: operations.deleteUnitMeasure,
	},
	'/api/users/options': {
		get: operations.getUsersOptions,
	},
	'/api/users': {
		get: operations.getUsers,
		post: operations.createUser,
	},
	'/api/users/{id}': {
		get: operations.getUser,
		patch: operations.updateUser,
		delete: operations.deleteUser,
	},
	'/api/users/{id}/password': {
		patch: operations.changePassword,
		delete: operations.deletePassword,
	},
	'/api/legal-entities/options': {
		get: operations.getCompanyLegalEntityOptions,
	},
	'/api/legal-entities': {
		get: operations.getCompanyLegalEntities,
		post: operations.createCompanyLegalEntity,
	},
	'/api/legal-entities/{id}': {
		get: operations.getCompanyLegalEntity,
		patch: operations.updateCompanyLegalEntity,
		delete: operations.deleteCompanyLegalEntity,
	},
	'/api/plan-payments/options': {
		get: operations.getPlanPaymentsOptions,
	},
	'/api/plan-payments': {
		get: operations.getPlanPayments,
		post: operations.createPlanPayment,
	},
	'/api/plan-payments/{id}': {
		get: operations.getPlanPayment,
		patch: operations.updatePlanPayment,
		delete: operations.deletePlanPayment,
	},
	'/api/plan-payments/bulk': {
		post: operations.createPlanPayments,
	},
	'/api/plan-payments/{id}/split': {
		post: operations.splitPlanPayment,
	},
	'/api/cash-flows': {
		get: operations.getCashFlows,
		post: operations.createCashFlow,
	},
	'/api/cash-flows/{id}': {
		get: operations.getCashFlow,
		patch: operations.updateCashFlow,
		delete: operations.deleteCashFlow,
	},
	'/api/cash-flows/bulk': {
		patch: operations.updateCashFlows,
	},
	'/api/transactions/options': {
		get: operations.getTransactionsOptions,
	},
	'/api/transactions': {
		get: operations.getTransactions,
		post: operations.createTransaction,
	},
	'/api/transactions/{id}': {
		get: operations.getTransaction,
		patch: operations.updateTransaction,
		delete: operations.deleteTransaction,
	},
	'/api/financial-accounts/options': {
		get: operations.getFinancialAccountsOptions,
	},
	'/api/financial-accounts': {
		get: operations.getFinancialAccounts,
		post: operations.createFinancialAccount,
	},
	'/api/financial-accounts/{id}': {
		get: operations.getFinancialAccount,
		patch: operations.updateFinancialAccount,
		delete: operations.deleteFinancialAccount,
	},
	'/api/financial-articles/options': {
		get: operations.getFinancialArticlesOptions,
	},
	'/api/financial-articles': {
		get: operations.getFinancialArticles,
		post: operations.createFinancialArticle,
	},
	'/api/financial-articles/{id}': {
		get: operations.getFinancialArticle,
		patch: operations.updateFinancialArticle,
		delete: operations.deleteFinancialArticle,
	},
	'/api/financial-articles/reorder/bulk': {
		patch: operations.reorderFinancialArticles,
	},
	'/api/payment-stages/options': {
		get: operations.getPaymentStagesOptions,
	},
	'/api/payment-stages': {
		get: operations.getPaymentStages,
		post: operations.createPaymentStage,
	},
	'/api/payment-stages/{id}': {
		get: operations.getPaymentStage,
		patch: operations.updatePaymentStage,
		delete: operations.deletePaymentStage,
	},
	'/api/payment-stages/bulk': {
		post: operations.createPaymentStages,
	},
	'/api/services': {
		get: operations.getServices,
		post: operations.createService,
	},
	'/api/services/{id}': {
		get: operations.getService,
		patch: operations.updateService,
		delete: operations.deleteService,
	},
} as const;
