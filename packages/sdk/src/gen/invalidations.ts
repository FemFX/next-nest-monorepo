import type { UseMutationOptions } from '@tanstack/react-query';
import type {
	ArchiveAllNotificationsMutationResponse,
	ChangePasswordMutationRequest,
	ChangePasswordMutationResponse,
	ChangePasswordPathParams,
	CopyFileMutationRequest,
	CopyFileMutationResponse,
	CopyFilePathParams,
	CopyFolderMutationRequest,
	CopyFolderMutationResponse,
	CopyFolderPathParams,
	CreateArchitecturalProjectMemberMutationRequest,
	CreateArchitecturalProjectMemberMutationResponse,
	CreateArchitecturalProjectMemberPathParams,
	CreateArchitecturalProjectMutationRequest,
	CreateArchitecturalProjectMutationResponse,
	CreateAttachmentMutationRequest,
	CreateAttachmentMutationResponse,
	CreateAttachmentsMutationRequest,
	CreateAttachmentsMutationResponse,
	CreateCashFlowMutationRequest,
	CreateCashFlowMutationResponse,
	CreateChecklistItemMutationRequest,
	CreateChecklistItemMutationResponse,
	CreateChecklistItemPathParams,
	CreateCommentMutationRequest,
	CreateCommentMutationResponse,
	CreateCompanyLegalEntityMutationRequest,
	CreateCompanyLegalEntityMutationResponse,
	CreateConfigurationDocumentTemplateMutationRequest,
	CreateConfigurationDocumentTemplateMutationResponse,
	CreateContactMutationRequest,
	CreateContactMutationResponse,
	CreateContactSocialNetworkMutationRequest,
	CreateContactSocialNetworkMutationResponse,
	CreateContactSocialNetworkPathParams,
	CreateCounterpartyContactMutationRequest,
	CreateCounterpartyContactMutationResponse,
	CreateCounterpartyContactPathParams,
	CreateCounterpartyMutationRequest,
	CreateCounterpartyMutationResponse,
	CreateFileMutationRequest,
	CreateFileMutationResponse,
	CreateFileVersionMutationRequest,
	CreateFileVersionMutationResponse,
	CreateFileVersionPathParams,
	CreateFilesMutationRequest,
	CreateFilesMutationResponse,
	CreateFinancialAccountMutationRequest,
	CreateFinancialAccountMutationResponse,
	CreateFinancialArticleMutationRequest,
	CreateFinancialArticleMutationResponse,
	CreateFolderMutationRequest,
	CreateFolderMutationResponse,
	CreateGanttLinkMutationRequest,
	CreateGanttLinkMutationResponse,
	CreateManyProjectMediaFromFileMutationRequest,
	CreateManyProjectMediaFromFileMutationResponse,
	CreatePaymentStageMutationRequest,
	CreatePaymentStageMutationResponse,
	CreatePaymentStagesMutationRequest,
	CreatePaymentStagesMutationResponse,
	CreatePlanPaymentMutationRequest,
	CreatePlanPaymentMutationResponse,
	CreatePlanPaymentsMutationRequest,
	CreatePlanPaymentsMutationResponse,
	CreateProjectAgreementMutationRequest,
	CreateProjectAgreementMutationResponse,
	CreateProjectAgreementOnSpecificationLineMutationRequest,
	CreateProjectAgreementOnSpecificationLineMutationResponse,
	CreateProjectAgreementOnSpecificationLinePathParams,
	CreateProjectAgreementPathParams,
	CreateProjectContactsMutationRequest,
	CreateProjectContactsMutationResponse,
	CreateProjectContactsPathParams,
	CreateProjectDocumentationFileMutationRequest,
	CreateProjectDocumentationFileMutationResponse,
	CreateProjectDocumentationFilePathParams,
	CreateProjectIssueMutationRequest,
	CreateProjectIssueMutationResponse,
	CreateProjectIssuePathParams,
	CreateProjectLabelMutationRequest,
	CreateProjectLabelMutationResponse,
	CreateProjectMediaBulkMutationRequest,
	CreateProjectMediaBulkMutationResponse,
	CreateProjectMediaFromFileMutationRequest,
	CreateProjectMediaFromFileMutationResponse,
	CreateProjectMediaFromFilePathParams,
	CreateProjectMediaMutationRequest,
	CreateProjectMediaMutationResponse,
	CreateProjectMediaPathParams,
	CreateProjectMemberMutationRequest,
	CreateProjectMemberMutationResponse,
	CreateProjectMemberPathParams,
	CreateProjectMutationRequest,
	CreateProjectMutationResponse,
	CreateProjectReportMutationRequest,
	CreateProjectReportMutationResponse,
	CreateProjectReportPathParams,
	CreateProjectResourceMutationRequest,
	CreateProjectResourceMutationResponse,
	CreateProjectResourcePathParams,
	CreateProjectSpecificationLineMutationRequest,
	CreateProjectSpecificationLineMutationResponse,
	CreateProjectSpecificationLinePathParams,
	CreateProjectSpecificationLinesMutationRequest,
	CreateProjectSpecificationLinesMutationResponse,
	CreateProjectSpecificationLinesPathParams,
	CreateProjectSpecificationSectionMutationRequest,
	CreateProjectSpecificationSectionMutationResponse,
	CreateProjectSpecificationSectionPathParams,
	CreateProjectSpecificationSectionsMutationRequest,
	CreateProjectSpecificationSectionsMutationResponse,
	CreateProjectSpecificationSectionsPathParams,
	CreateProjectStageChecklistItemMutationRequest,
	CreateProjectStageChecklistItemMutationResponse,
	CreateProjectStageChecklistItemPathParams,
	CreateProjectStageMutationRequest,
	CreateProjectStageMutationResponse,
	CreateProjectStagePathParams,
	CreateProjectWorkChecklistItemMutationRequest,
	CreateProjectWorkChecklistItemMutationResponse,
	CreateProjectWorkChecklistItemPathParams,
	CreateProjectWorkMutationRequest,
	CreateProjectWorkMutationResponse,
	CreateProjectWorkPathParams,
	CreateResourceMutationRequest,
	CreateResourceMutationResponse,
	CreateResourceSupplierMutationRequest,
	CreateResourceSupplierMutationResponse,
	CreateResourceSupplierPathParams,
	CreateServiceMutationRequest,
	CreateServiceMutationResponse,
	CreateStageMutationRequest,
	CreateStageMutationResponse,
	CreateStageWorkMutationRequest,
	CreateStageWorkMutationResponse,
	CreateStageWorkPathParams,
	CreateSupplyOrderItemMutationRequest,
	CreateSupplyOrderItemMutationResponse,
	CreateSupplyOrderItemPathParams,
	CreateSupplyOrderMutationRequest,
	CreateSupplyOrderMutationResponse,
	CreateSupplyRequestMutationRequest,
	CreateSupplyRequestMutationResponse,
	CreateTaskChecklistMutationRequest,
	CreateTaskChecklistMutationResponse,
	CreateTaskChecklistPathParams,
	CreateTaskEntityMutationResponse,
	CreateTaskEntityPathParams,
	CreateTaskFromCommentMutationRequest,
	CreateTaskFromCommentMutationResponse,
	CreateTaskFromCommentPathParams,
	CreateTaskLabelMutationRequest,
	CreateTaskLabelMutationResponse,
	CreateTaskMemberMutationRequest,
	CreateTaskMemberMutationResponse,
	CreateTaskMemberPathParams,
	CreateTaskMutationRequest,
	CreateTaskMutationResponse,
	CreateTasksEntityMutationRequest,
	CreateTasksEntityMutationResponse,
	CreateTransactionMutationRequest,
	CreateTransactionMutationResponse,
	CreateUnitMeasureMutationRequest,
	CreateUnitMeasureMutationResponse,
	CreateUserMutationRequest,
	CreateUserMutationResponse,
	CreateWorkActItemMutationRequest,
	CreateWorkActItemMutationResponse,
	CreateWorkActItemPathParams,
	CreateWorkActMutationRequest,
	CreateWorkActMutationResponse,
	CreateWorkMutationRequest,
	CreateWorkMutationResponse,
	CreateWorkResourceMutationRequest,
	CreateWorkResourceMutationResponse,
	CreateWorkResourcePathParams,
	CreateWorkSubcontractorMutationRequest,
	CreateWorkSubcontractorMutationResponse,
	CreateWorkSubcontractorPathParams,
	DelegateTaskMutationRequest,
	DelegateTaskMutationResponse,
	DelegateTaskPathParams,
	DeleteArchitecturalProjectMemberMutationResponse,
	DeleteArchitecturalProjectMemberPathParams,
	DeleteArchitecturalProjectMutationResponse,
	DeleteArchitecturalProjectPathParams,
	DeleteAttachmentMutationResponse,
	DeleteAttachmentPathParams,
	DeleteCashFlowMutationResponse,
	DeleteCashFlowPathParams,
	DeleteChecklistItemMutationResponse,
	DeleteChecklistItemPathParams,
	DeleteCommentMutationResponse,
	DeleteCommentPathParams,
	DeleteCompanyLegalEntityMutationResponse,
	DeleteCompanyLegalEntityPathParams,
	DeleteConfigurationDocumentTemplateMutationResponse,
	DeleteConfigurationDocumentTemplatePathParams,
	DeleteContactMutationResponse,
	DeleteContactPathParams,
	DeleteContactSocialNetworkMutationResponse,
	DeleteContactSocialNetworkPathParams,
	DeleteCounterpartyContactMutationResponse,
	DeleteCounterpartyContactPathParams,
	DeleteCounterpartyMutationResponse,
	DeleteCounterpartyPathParams,
	DeleteFileMutationResponse,
	DeleteFilePathParams,
	DeleteFilesMutationRequest,
	DeleteFilesMutationResponse,
	DeleteFinancialAccountMutationResponse,
	DeleteFinancialAccountPathParams,
	DeleteFinancialArticleMutationResponse,
	DeleteFinancialArticlePathParams,
	DeleteFolderMutationResponse,
	DeleteFolderPathParams,
	DeleteFoldersMutationRequest,
	DeleteFoldersMutationResponse,
	DeleteGanttLinkMutationResponse,
	DeleteGanttLinkPathParams,
	DeleteLabelOnArchitecturalProjectMutationResponse,
	DeleteLabelOnArchitecturalProjectPathParams,
	DeleteLabelOnProjectMutationResponse,
	DeleteLabelOnProjectPathParams,
	DeleteLabelOnTaskMutationResponse,
	DeleteLabelOnTaskPathParams,
	DeleteNotificationMutationResponse,
	DeleteNotificationPathParams,
	DeletePasswordMutationResponse,
	DeletePasswordPathParams,
	DeletePaymentStageMutationResponse,
	DeletePaymentStagePathParams,
	DeletePlanPaymentMutationResponse,
	DeletePlanPaymentPathParams,
	DeleteProjectAgreementMutationResponse,
	DeleteProjectAgreementOnSpecificationLineMutationResponse,
	DeleteProjectAgreementOnSpecificationLinePathParams,
	DeleteProjectAgreementPathParams,
	DeleteProjectContactMutationResponse,
	DeleteProjectContactPathParams,
	DeleteProjectDocumentationFileMutationResponse,
	DeleteProjectDocumentationFilePathParams,
	DeleteProjectIssueMutationResponse,
	DeleteProjectIssuePathParams,
	DeleteProjectLabelMutationResponse,
	DeleteProjectLabelPathParams,
	DeleteProjectMediaMutationResponse,
	DeleteProjectMediaPathParams,
	DeleteProjectMemberMutationResponse,
	DeleteProjectMemberPathParams,
	DeleteProjectMutationResponse,
	DeleteProjectPathParams,
	DeleteProjectReportMutationResponse,
	DeleteProjectReportPathParams,
	DeleteProjectResourceMutationResponse,
	DeleteProjectResourcePathParams,
	DeleteProjectSpecificationLineMutationResponse,
	DeleteProjectSpecificationLinePathParams,
	DeleteProjectSpecificationSectionMutationResponse,
	DeleteProjectSpecificationSectionPathParams,
	DeleteProjectStageChecklistItemMutationResponse,
	DeleteProjectStageChecklistItemPathParams,
	DeleteProjectStageMutationResponse,
	DeleteProjectStagePathParams,
	DeleteProjectWorkChecklistItemMutationResponse,
	DeleteProjectWorkChecklistItemPathParams,
	DeleteProjectWorkDependencyMutationRequest,
	DeleteProjectWorkDependencyMutationResponse,
	DeleteProjectWorkDependencyPathParams,
	DeleteProjectWorkMutationResponse,
	DeleteProjectWorkPathParams,
	DeleteResourceMutationResponse,
	DeleteResourcePathParams,
	DeleteResourceSupplierMutationResponse,
	DeleteResourceSupplierPathParams,
	DeleteServiceMutationResponse,
	DeleteServicePathParams,
	DeleteStageMutationResponse,
	DeleteStagePathParams,
	DeleteStageWorkMutationResponse,
	DeleteStageWorkPathParams,
	DeleteStorageObjectMutationResponse,
	DeleteStorageObjectPathParams,
	DeleteSupplyOrderItemMutationResponse,
	DeleteSupplyOrderItemPathParams,
	DeleteSupplyOrderMutationResponse,
	DeleteSupplyOrderPathParams,
	DeleteSupplyRequestMutationResponse,
	DeleteSupplyRequestPathParams,
	DeleteTaskChecklistMutationResponse,
	DeleteTaskChecklistPathParams,
	DeleteTaskEntityMutationResponse,
	DeleteTaskEntityPathParams,
	DeleteTaskLabelMutationResponse,
	DeleteTaskLabelPathParams,
	DeleteTaskMemberMutationResponse,
	DeleteTaskMemberPathParams,
	DeleteTaskMutationResponse,
	DeleteTaskPathParams,
	DeleteTasksMutationRequest,
	DeleteTasksMutationResponse,
	DeleteTransactionMutationResponse,
	DeleteTransactionPathParams,
	DeleteUnitMeasureMutationResponse,
	DeleteUnitMeasurePathParams,
	DeleteUserMutationResponse,
	DeleteUserPathParams,
	DeleteWorkActItemMutationResponse,
	DeleteWorkActItemPathParams,
	DeleteWorkActMutationResponse,
	DeleteWorkActPathParams,
	DeleteWorkMutationResponse,
	DeleteWorkPathParams,
	DeleteWorkResourceMutationResponse,
	DeleteWorkResourcePathParams,
	DeleteWorkSubcontractorMutationResponse,
	DeleteWorkSubcontractorPathParams,
	DownloadAttachmentsAsZipQueryResponse,
	ExportSpecificationMutationResponse,
	ExportSpecificationPathParams,
	GenerateArchitecturalProjectContractMutationResponse,
	GenerateArchitecturalProjectContractPathParams,
	GenerateFolderArchivePathParams,
	GenerateFolderArchiveQueryResponse,
	GenerateProjectAgreementDocumentMutationResponse,
	GenerateProjectAgreementDocumentPathParams,
	GenerateProjectContractMutationResponse,
	GenerateProjectContractPathParams,
	GetAllStorageItemsQueryResponse,
	GetArchitecturalProjectMemberPathParams,
	GetArchitecturalProjectMemberQueryResponse,
	GetArchitecturalProjectMembersPathParams,
	GetArchitecturalProjectMembersQueryResponse,
	GetArchitecturalProjectOptionsQueryResponse,
	GetArchitecturalProjectPathParams,
	GetArchitecturalProjectQueryResponse,
	GetArchitecturalProjectsQueryResponse,
	GetAttachmentPathParams,
	GetAttachmentQueryResponse,
	GetAttachmentsQueryResponse,
	GetAuditTrailsQueryResponse,
	GetBalanceQueryResponse,
	GetCashFlowPathParams,
	GetCashFlowQueryResponse,
	GetCashFlowReportQueryResponse,
	GetCashFlowsQueryResponse,
	GetCommentPathParams,
	GetCommentQueryResponse,
	GetCommentsQueryResponse,
	GetCompanyLegalEntitiesQueryResponse,
	GetCompanyLegalEntityOptionsQueryResponse,
	GetCompanyLegalEntityPathParams,
	GetCompanyLegalEntityQueryResponse,
	GetConfigurationDocumentTemplatePathParams,
	GetConfigurationDocumentTemplateQueryResponse,
	GetConfigurationDocumentTemplatesQueryResponse,
	GetContactPathParams,
	GetContactQueryResponse,
	GetContactSocialNetworkPathParams,
	GetContactSocialNetworkQueryResponse,
	GetContactSocialNetworksPathParams,
	GetContactSocialNetworksQueryResponse,
	GetContactsOptionsQueryResponse,
	GetContactsQueryResponse,
	GetCounterpartiesQueryResponse,
	GetCounterpartyContactPathParams,
	GetCounterpartyContactQueryResponse,
	GetCounterpartyContactsPathParams,
	GetCounterpartyContactsQueryResponse,
	GetCounterpartyOptionsQueryResponse,
	GetCounterpartyPathParams,
	GetCounterpartyQueryResponse,
	GetCurrentSessionQueryResponse,
	GetFilePathParams,
	GetFileQueryResponse,
	GetFilesQueryResponse,
	GetFinancialAccountPathParams,
	GetFinancialAccountQueryResponse,
	GetFinancialAccountsOptionsQueryResponse,
	GetFinancialAccountsQueryResponse,
	GetFinancialArticlePathParams,
	GetFinancialArticleQueryResponse,
	GetFinancialArticlesOptionsQueryResponse,
	GetFinancialArticlesQueryResponse,
	GetFolderPathParams,
	GetFolderQueryResponse,
	GetFoldersQueryResponse,
	GetGanttDataPathParams,
	GetGanttDataQueryResponse,
	GetIncomesQueryResponse,
	GetLabelsOnArchitecturalProjectPathParams,
	GetLabelsOnArchitecturalProjectQueryResponse,
	GetLabelsOnProjectPathParams,
	GetLabelsOnProjectQueryResponse,
	GetLabelsOnTaskPathParams,
	GetLabelsOnTaskQueryResponse,
	GetNotificationPathParams,
	GetNotificationQueryResponse,
	GetNotificationsQueryResponse,
	GetOAuthAccountsQueryResponse,
	GetOutcomesQueryResponse,
	GetPaymentStagePathParams,
	GetPaymentStageQueryResponse,
	GetPaymentStagesOptionsQueryResponse,
	GetPaymentStagesQueryResponse,
	GetPlanPaymentPathParams,
	GetPlanPaymentQueryResponse,
	GetPlanPaymentsOptionsQueryResponse,
	GetPlanPaymentsQueryResponse,
	GetPnLReportByProjectPathParams,
	GetPnLReportByProjectQueryResponse,
	GetPnLReportQueryResponse,
	GetProjectAdditionalEventsPathParams,
	GetProjectAdditionalEventsQueryResponse,
	GetProjectAgreementOnSpecificationLinePathParams,
	GetProjectAgreementOnSpecificationLineQueryResponse,
	GetProjectAgreementOnSpecificationLinesPathParams,
	GetProjectAgreementOnSpecificationLinesQueryResponse,
	GetProjectAgreementPathParams,
	GetProjectAgreementQueryResponse,
	GetProjectAgreementsOptionsQueryResponse,
	GetProjectAgreementsPathParams,
	GetProjectAgreementsQueryResponse,
	GetProjectContactPathParams,
	GetProjectContactQueryResponse,
	GetProjectContactsPathParams,
	GetProjectContactsQueryResponse,
	GetProjectDocumentationFilesPathParams,
	GetProjectDocumentationFilesQueryResponse,
	GetProjectFinancesPathParams,
	GetProjectFinancesQueryResponse,
	GetProjectFolderIdPathParams,
	GetProjectFolderIdQueryResponse,
	GetProjectInProgressCriteriaPathParams,
	GetProjectInProgressCriteriaQueryResponse,
	GetProjectIssuePathParams,
	GetProjectIssueQueryResponse,
	GetProjectIssuesQueryResponse,
	GetProjectLabelsQueryResponse,
	GetProjectMediaFilePathParams,
	GetProjectMediaFileQueryResponse,
	GetProjectMediaQueryResponse,
	GetProjectMemberPathParams,
	GetProjectMemberQueryResponse,
	GetProjectMembersPathParams,
	GetProjectMembersQueryResponse,
	GetProjectOptionsQueryResponse,
	GetProjectPathParams,
	GetProjectQueryResponse,
	GetProjectReportOptionsQueryResponse,
	GetProjectReportPathParams,
	GetProjectReportQueryResponse,
	GetProjectReportsQueryResponse,
	GetProjectResourcePathParams,
	GetProjectResourceQueryResponse,
	GetProjectResourcesQueryResponse,
	GetProjectSpecificationLineOptionsQueryResponse,
	GetProjectSpecificationLinePathParams,
	GetProjectSpecificationLineQueryResponse,
	GetProjectSpecificationLinesPathParams,
	GetProjectSpecificationLinesQueryResponse,
	GetProjectSpecificationSectionsPathParams,
	GetProjectSpecificationSectionsQueryResponse,
	GetProjectStageChecklistItemsPathParams,
	GetProjectStageChecklistItemsQueryResponse,
	GetProjectStageOptionsQueryResponse,
	GetProjectStagePathParams,
	GetProjectStageQueryResponse,
	GetProjectStagesPathParams,
	GetProjectStagesQueryResponse,
	GetProjectTitlePathParams,
	GetProjectTitleQueryResponse,
	GetProjectWorkChecklistItemsPathParams,
	GetProjectWorkChecklistItemsQueryResponse,
	GetProjectWorkOptionsQueryResponse,
	GetProjectWorkPathParams,
	GetProjectWorkQueryResponse,
	GetProjectWorksQueryResponse,
	GetProjectsQueryResponse,
	GetResourcePathParams,
	GetResourceQueryResponse,
	GetResourceSupplierPathParams,
	GetResourceSupplierQueryResponse,
	GetResourceSuppliersPathParams,
	GetResourceSuppliersQueryResponse,
	GetResourcesOptionsQueryResponse,
	GetResourcesQueryResponse,
	GetServicePathParams,
	GetServiceQueryResponse,
	GetServicesQueryResponse,
	GetSessionsQueryResponse,
	GetSettingPathParams,
	GetSettingQueryResponse,
	GetSettingsQueryResponse,
	GetStagePathParams,
	GetStageQueryResponse,
	GetStageWorkPathParams,
	GetStageWorkQueryResponse,
	GetStageWorksPathParams,
	GetStageWorksQueryResponse,
	GetStagesOptionsQueryResponse,
	GetStagesQueryResponse,
	GetStorageItemsQueryResponse,
	GetStorageObjectBySha256PathParams,
	GetStorageObjectBySha256QueryResponse,
	GetStorageObjectPathParams,
	GetStorageObjectQueryResponse,
	GetStorageObjectsQueryResponse,
	GetSubcontractorOnWorkPathParams,
	GetSubcontractorOnWorkQueryResponse,
	GetSupplyOrderDeliveriesCountQueryResponse,
	GetSupplyOrderDeliveryEventsQueryResponse,
	GetSupplyOrderItemPathParams,
	GetSupplyOrderItemQueryResponse,
	GetSupplyOrderItemsPathParams,
	GetSupplyOrderItemsQueryResponse,
	GetSupplyOrderPathParams,
	GetSupplyOrderQueryResponse,
	GetSupplyOrdersOptionsQueryResponse,
	GetSupplyOrdersQueryResponse,
	GetSupplyRequestPathParams,
	GetSupplyRequestQueryResponse,
	GetSupplyRequestsOptionsQueryResponse,
	GetSupplyRequestsQueryResponse,
	GetTaskEntitiesPathParams,
	GetTaskEntitiesQueryResponse,
	GetTaskLabelsQueryResponse,
	GetTaskMembersPathParams,
	GetTaskMembersQueryResponse,
	GetTaskPathParams,
	GetTaskQueryResponse,
	GetTaskTitlePathParams,
	GetTaskTitleQueryResponse,
	GetTasksOptionsQueryResponse,
	GetTasksQueryResponse,
	GetTasksStatsQueryResponse,
	GetTopProjectByIncomeQueryResponse,
	GetTopProjectByOutcomeQueryResponse,
	GetTotalSizeQueryResponse,
	GetTransactionPathParams,
	GetTransactionQueryResponse,
	GetTransactionsOptionsQueryResponse,
	GetTransactionsQueryResponse,
	GetTrashObjectsQueryResponse,
	GetUnitMeasurePathParams,
	GetUnitMeasureQueryResponse,
	GetUnitMeasuresOptionsQueryResponse,
	GetUnitMeasuresQueryResponse,
	GetUserPathParams,
	GetUserQueryResponse,
	GetUsersOptionsQueryResponse,
	GetUsersQueryResponse,
	GetWorkActItemPathParams,
	GetWorkActItemQueryResponse,
	GetWorkActItemsPathParams,
	GetWorkActItemsQueryResponse,
	GetWorkActPathParams,
	GetWorkActQueryResponse,
	GetWorkActsOptionsQueryResponse,
	GetWorkActsQueryResponse,
	GetWorkPathParams,
	GetWorkQueryResponse,
	GetWorkResourcePathParams,
	GetWorkResourceQueryResponse,
	GetWorkResourcesPathParams,
	GetWorkResourcesQueryResponse,
	GetWorkSubcontractorsPathParams,
	GetWorkSubcontractorsQueryResponse,
	GetWorksOptionsQueryResponse,
	GetWorksQueryResponse,
	HandleProjectSpecificationLinesMutationRequest,
	HandleProjectSpecificationLinesMutationResponse,
	HandleProjectSpecificationLinesPathParams,
	HandleProjectSpecificationSectionsMutationRequest,
	HandleProjectSpecificationSectionsMutationResponse,
	HandleProjectSpecificationSectionsPathParams,
	HasUnreadNotificationsQueryResponse,
	HealthQueryResponse,
	ImportSpecificationMutationResponse,
	ImportSpecificationPathParams,
	LinkArchitecturalProjectMutationRequest,
	LinkArchitecturalProjectMutationResponse,
	LinkArchitecturalProjectPathParams,
	LinkOAuthAccountCallbackPathParams,
	LinkOAuthAccountCallbackQueryResponse,
	LinkOAuthAccountPathParams,
	LinkOAuthAccountQueryResponse,
	OAuthAuthorizePathParams,
	OAuthAuthorizeQueryResponse,
	OAuthCallbackPathParams,
	OAuthCallbackQueryResponse,
	RejectTaskMutationRequest,
	RejectTaskMutationResponse,
	RejectTaskPathParams,
	ReorderArchitecturalProjectsMutationRequest,
	ReorderArchitecturalProjectsMutationResponse,
	ReorderFinancialArticlesMutationRequest,
	ReorderFinancialArticlesMutationResponse,
	ReorderProjectSpecificationLinesMutationRequest,
	ReorderProjectSpecificationLinesMutationResponse,
	ReorderProjectSpecificationLinesPathParams,
	ReorderProjectSpecificationSectionsMutationRequest,
	ReorderProjectSpecificationSectionsMutationResponse,
	ReorderProjectSpecificationSectionsPathParams,
	ReorderProjectStageChecklistsMutationRequest,
	ReorderProjectStageChecklistsMutationResponse,
	ReorderProjectStagesMutationRequest,
	ReorderProjectStagesMutationResponse,
	ReorderProjectWorkChecklistsMutationRequest,
	ReorderProjectWorkChecklistsMutationResponse,
	ReorderProjectWorksMutationRequest,
	ReorderProjectWorksMutationResponse,
	ReorderProjectsMutationRequest,
	ReorderProjectsMutationResponse,
	ReorderStorageItemsMutationRequest,
	ReorderStorageItemsMutationResponse,
	ReorderTaskEntitiesMutationRequest,
	ReorderTaskEntitiesMutationResponse,
	ReorderTaskEntitiesPathParams,
	ReorderTasksMutationRequest,
	ReorderTasksMutationResponse,
	RevokeAllSessionsMutationResponse,
	RevokeSessionMutationResponse,
	RevokeSessionPathParams,
	SendNotificationMutationResponse,
	SendPushMutationResponse,
	SetLabelsOnArchitecturalProjectMutationRequest,
	SetLabelsOnArchitecturalProjectMutationResponse,
	SetLabelsOnArchitecturalProjectPathParams,
	SetLabelsOnProjectMutationRequest,
	SetLabelsOnProjectMutationResponse,
	SetLabelsOnProjectPathParams,
	SetLabelsOnTaskMutationRequest,
	SetLabelsOnTaskMutationResponse,
	SetLabelsOnTaskPathParams,
	SetSettingValueMutationRequest,
	SetSettingValueMutationResponse,
	SetSettingValuePathParams,
	SignInMutationRequest,
	SignInMutationResponse,
	SignOutMutationResponse,
	SplitPlanPaymentMutationRequest,
	SplitPlanPaymentMutationResponse,
	SplitPlanPaymentPathParams,
	SwapProjectWorkMutationRequest,
	SwapProjectWorkMutationResponse,
	SwapProjectWorkPathParams,
	SynchronizeUnitPricesByProjectMutationResponse,
	SynchronizeUnitPricesByProjectPathParams,
	UnlinkArchitecturalProjectMutationRequest,
	UnlinkArchitecturalProjectMutationResponse,
	UnlinkArchitecturalProjectPathParams,
	UnlinkOAuthAccountMutationResponse,
	UnlinkOAuthAccountPathParams,
	UpdateArchitecturalProjectMemberMutationRequest,
	UpdateArchitecturalProjectMemberMutationResponse,
	UpdateArchitecturalProjectMemberPathParams,
	UpdateArchitecturalProjectMutationRequest,
	UpdateArchitecturalProjectMutationResponse,
	UpdateArchitecturalProjectPathParams,
	UpdateAttachmentMutationRequest,
	UpdateAttachmentMutationResponse,
	UpdateAttachmentPathParams,
	UpdateCashFlowMutationRequest,
	UpdateCashFlowMutationResponse,
	UpdateCashFlowPathParams,
	UpdateCashFlowsMutationRequest,
	UpdateCashFlowsMutationResponse,
	UpdateChecklistItemMutationRequest,
	UpdateChecklistItemMutationResponse,
	UpdateChecklistItemPathParams,
	UpdateCommentMutationRequest,
	UpdateCommentMutationResponse,
	UpdateCommentPathParams,
	UpdateCompanyLegalEntityMutationRequest,
	UpdateCompanyLegalEntityMutationResponse,
	UpdateCompanyLegalEntityPathParams,
	UpdateConfigurationDocumentTemplateMutationRequest,
	UpdateConfigurationDocumentTemplateMutationResponse,
	UpdateConfigurationDocumentTemplatePathParams,
	UpdateContactMutationRequest,
	UpdateContactMutationResponse,
	UpdateContactPathParams,
	UpdateContactSocialNetworkMutationRequest,
	UpdateContactSocialNetworkMutationResponse,
	UpdateContactSocialNetworkPathParams,
	UpdateCounterpartyContactMutationRequest,
	UpdateCounterpartyContactMutationResponse,
	UpdateCounterpartyContactPathParams,
	UpdateCounterpartyMutationRequest,
	UpdateCounterpartyMutationResponse,
	UpdateCounterpartyPathParams,
	UpdateFileMutationRequest,
	UpdateFileMutationResponse,
	UpdateFilePathParams,
	UpdateFilesMutationRequest,
	UpdateFilesMutationResponse,
	UpdateFinancialAccountMutationRequest,
	UpdateFinancialAccountMutationResponse,
	UpdateFinancialAccountPathParams,
	UpdateFinancialArticleMutationRequest,
	UpdateFinancialArticleMutationResponse,
	UpdateFinancialArticlePathParams,
	UpdateFolderMutationRequest,
	UpdateFolderMutationResponse,
	UpdateFolderPathParams,
	UpdateFoldersMutationRequest,
	UpdateFoldersMutationResponse,
	UpdateGanttWorkMutationRequest,
	UpdateGanttWorkMutationResponse,
	UpdateGanttWorkPathParams,
	UpdateNotificationMutationRequest,
	UpdateNotificationMutationResponse,
	UpdateNotificationPathParams,
	UpdatePaymentStageMutationRequest,
	UpdatePaymentStageMutationResponse,
	UpdatePaymentStagePathParams,
	UpdatePlanPaymentMutationRequest,
	UpdatePlanPaymentMutationResponse,
	UpdatePlanPaymentPathParams,
	UpdateProjectAgreementMutationRequest,
	UpdateProjectAgreementMutationResponse,
	UpdateProjectAgreementOnSpecificationLineMutationRequest,
	UpdateProjectAgreementOnSpecificationLineMutationResponse,
	UpdateProjectAgreementOnSpecificationLinePathParams,
	UpdateProjectAgreementPathParams,
	UpdateProjectContactMutationRequest,
	UpdateProjectContactMutationResponse,
	UpdateProjectContactPathParams,
	UpdateProjectDocumentationFileMutationRequest,
	UpdateProjectDocumentationFileMutationResponse,
	UpdateProjectDocumentationFilePathParams,
	UpdateProjectIssueMutationRequest,
	UpdateProjectIssueMutationResponse,
	UpdateProjectIssuePathParams,
	UpdateProjectLabelMutationRequest,
	UpdateProjectLabelMutationResponse,
	UpdateProjectLabelPathParams,
	UpdateProjectMediaMutationRequest,
	UpdateProjectMediaMutationResponse,
	UpdateProjectMediaPathParams,
	UpdateProjectMutationRequest,
	UpdateProjectMutationResponse,
	UpdateProjectPathParams,
	UpdateProjectReportMutationRequest,
	UpdateProjectReportMutationResponse,
	UpdateProjectReportPathParams,
	UpdateProjectResourceMutationRequest,
	UpdateProjectResourceMutationResponse,
	UpdateProjectResourcePathParams,
	UpdateProjectSpecificationLineMutationRequest,
	UpdateProjectSpecificationLineMutationResponse,
	UpdateProjectSpecificationLinePathParams,
	UpdateProjectSpecificationSectionMutationRequest,
	UpdateProjectSpecificationSectionMutationResponse,
	UpdateProjectSpecificationSectionPathParams,
	UpdateProjectStageChecklistItemMutationRequest,
	UpdateProjectStageChecklistItemMutationResponse,
	UpdateProjectStageChecklistItemPathParams,
	UpdateProjectStageMutationRequest,
	UpdateProjectStageMutationResponse,
	UpdateProjectStagePathParams,
	UpdateProjectWorkChecklistItemMutationRequest,
	UpdateProjectWorkChecklistItemMutationResponse,
	UpdateProjectWorkChecklistItemPathParams,
	UpdateProjectWorkMutationRequest,
	UpdateProjectWorkMutationResponse,
	UpdateProjectWorkPathParams,
	UpdateResourceMutationRequest,
	UpdateResourceMutationResponse,
	UpdateResourcePathParams,
	UpdateResourceSupplierMutationRequest,
	UpdateResourceSupplierMutationResponse,
	UpdateResourceSupplierPathParams,
	UpdateServiceMutationRequest,
	UpdateServiceMutationResponse,
	UpdateServicePathParams,
	UpdateStageMutationRequest,
	UpdateStageMutationResponse,
	UpdateStagePathParams,
	UpdateStageWorkMutationRequest,
	UpdateStageWorkMutationResponse,
	UpdateStageWorkPathParams,
	UpdateSupplyOrderItemMutationRequest,
	UpdateSupplyOrderItemMutationResponse,
	UpdateSupplyOrderItemPathParams,
	UpdateSupplyOrderMutationRequest,
	UpdateSupplyOrderMutationResponse,
	UpdateSupplyOrderPathParams,
	UpdateSupplyRequestMutationRequest,
	UpdateSupplyRequestMutationResponse,
	UpdateSupplyRequestPathParams,
	UpdateTaskChecklistMutationRequest,
	UpdateTaskChecklistMutationResponse,
	UpdateTaskChecklistPathParams,
	UpdateTaskLabelMutationRequest,
	UpdateTaskLabelMutationResponse,
	UpdateTaskLabelPathParams,
	UpdateTaskMemberMutationRequest,
	UpdateTaskMemberMutationResponse,
	UpdateTaskMemberPathParams,
	UpdateTaskMembersMutationRequest,
	UpdateTaskMembersMutationResponse,
	UpdateTaskMutationRequest,
	UpdateTaskMutationResponse,
	UpdateTaskPathParams,
	UpdateTasksMutationRequest,
	UpdateTasksMutationResponse,
	UpdateTransactionMutationRequest,
	UpdateTransactionMutationResponse,
	UpdateTransactionPathParams,
	UpdateUnitMeasureMutationRequest,
	UpdateUnitMeasureMutationResponse,
	UpdateUnitMeasurePathParams,
	UpdateUserMutationRequest,
	UpdateUserMutationResponse,
	UpdateUserPathParams,
	UpdateWorkActItemMutationRequest,
	UpdateWorkActItemMutationResponse,
	UpdateWorkActItemPathParams,
	UpdateWorkActMutationRequest,
	UpdateWorkActMutationResponse,
	UpdateWorkActPathParams,
	UpdateWorkMutationRequest,
	UpdateWorkMutationResponse,
	UpdateWorkPathParams,
	UpdateWorkResourceMutationRequest,
	UpdateWorkResourceMutationResponse,
	UpdateWorkResourcePathParams,
	UpdateWorkSubcontractorMutationRequest,
	UpdateWorkSubcontractorMutationResponse,
	UpdateWorkSubcontractorPathParams,
	ViewStorageObjectPathParams,
	ViewStorageObjectQueryResponse,
} from './index';

export type Invalidations = {
	useHealth: UseMutationOptions<
		HealthQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useSignIn: UseMutationOptions<
		SignInMutationResponse,
		unknown,
		{
			data: SignInMutationRequest;
		}
	>['onSuccess'];
	useSignOut: UseMutationOptions<
		SignOutMutationResponse,
		unknown,
		void
	>['onSuccess'];
	useOAuthAuthorize: UseMutationOptions<
		OAuthAuthorizeQueryResponse,
		unknown,
		OAuthAuthorizePathParams
	>['onSuccess'];
	useOAuthCallback: UseMutationOptions<
		OAuthCallbackQueryResponse,
		unknown,
		OAuthCallbackPathParams
	>['onSuccess'];
	useGetOAuthAccounts: UseMutationOptions<
		GetOAuthAccountsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useLinkOAuthAccount: UseMutationOptions<
		LinkOAuthAccountQueryResponse,
		unknown,
		LinkOAuthAccountPathParams
	>['onSuccess'];
	useLinkOAuthAccountCallback: UseMutationOptions<
		LinkOAuthAccountCallbackQueryResponse,
		unknown,
		LinkOAuthAccountCallbackPathParams
	>['onSuccess'];
	useUnlinkOAuthAccount: UseMutationOptions<
		UnlinkOAuthAccountMutationResponse,
		unknown,
		UnlinkOAuthAccountPathParams
	>['onSuccess'];
	useGetSessions: UseMutationOptions<
		GetSessionsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetCurrentSession: UseMutationOptions<
		GetCurrentSessionQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useRevokeSession: UseMutationOptions<
		RevokeSessionMutationResponse,
		unknown,
		RevokeSessionPathParams
	>['onSuccess'];
	useRevokeAllSessions: UseMutationOptions<
		RevokeAllSessionsMutationResponse,
		unknown,
		void
	>['onSuccess'];
	useGetNotifications: UseMutationOptions<
		GetNotificationsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useHasUnreadNotifications: UseMutationOptions<
		HasUnreadNotificationsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetNotification: UseMutationOptions<
		GetNotificationQueryResponse,
		unknown,
		GetNotificationPathParams
	>['onSuccess'];
	useUpdateNotification: UseMutationOptions<
		UpdateNotificationMutationResponse,
		unknown,
		UpdateNotificationPathParams & {
			data?: UpdateNotificationMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteNotification: UseMutationOptions<
		DeleteNotificationMutationResponse,
		unknown,
		DeleteNotificationPathParams
	>['onSuccess'];
	useArchiveAllNotifications: UseMutationOptions<
		ArchiveAllNotificationsMutationResponse,
		unknown,
		void
	>['onSuccess'];
	useGetTasksOptions: UseMutationOptions<
		GetTasksOptionsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetTasks: UseMutationOptions<
		GetTasksQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useCreateTask: UseMutationOptions<
		CreateTaskMutationResponse,
		unknown,
		{
			data: CreateTaskMutationRequest;
		}
	>['onSuccess'];
	useGetTasksStats: UseMutationOptions<
		GetTasksStatsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetTask: UseMutationOptions<
		GetTaskQueryResponse,
		unknown,
		GetTaskPathParams
	>['onSuccess'];
	useUpdateTask: UseMutationOptions<
		UpdateTaskMutationResponse,
		unknown,
		UpdateTaskPathParams & {
			data?: UpdateTaskMutationRequest | undefined;
		}
	>['onSuccess'];
	useDelegateTask: UseMutationOptions<
		DelegateTaskMutationResponse,
		unknown,
		DelegateTaskPathParams & {
			data?: DelegateTaskMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteTask: UseMutationOptions<
		DeleteTaskMutationResponse,
		unknown,
		DeleteTaskPathParams
	>['onSuccess'];
	useGetTaskTitle: UseMutationOptions<
		GetTaskTitleQueryResponse,
		unknown,
		GetTaskTitlePathParams
	>['onSuccess'];
	useReorderTasks: UseMutationOptions<
		ReorderTasksMutationResponse,
		unknown,
		{
			data: ReorderTasksMutationRequest;
		}
	>['onSuccess'];
	useCreateTaskFromComment: UseMutationOptions<
		CreateTaskFromCommentMutationResponse,
		unknown,
		CreateTaskFromCommentPathParams & {
			data?: CreateTaskFromCommentMutationRequest | undefined;
		}
	>['onSuccess'];
	useUpdateTasks: UseMutationOptions<
		UpdateTasksMutationResponse,
		unknown,
		{
			data: UpdateTasksMutationRequest;
		}
	>['onSuccess'];
	useRejectTask: UseMutationOptions<
		RejectTaskMutationResponse,
		unknown,
		RejectTaskPathParams & {
			data?: RejectTaskMutationRequest | undefined;
		}
	>['onSuccess'];
	useGetLabelsOnTask: UseMutationOptions<
		GetLabelsOnTaskQueryResponse,
		unknown,
		GetLabelsOnTaskPathParams
	>['onSuccess'];
	useSetLabelsOnTask: UseMutationOptions<
		SetLabelsOnTaskMutationResponse,
		unknown,
		SetLabelsOnTaskPathParams & {
			data?: SetLabelsOnTaskMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteLabelOnTask: UseMutationOptions<
		DeleteLabelOnTaskMutationResponse,
		unknown,
		DeleteLabelOnTaskPathParams
	>['onSuccess'];
	useDeleteTasks: UseMutationOptions<
		DeleteTasksMutationResponse,
		unknown,
		{
			data: DeleteTasksMutationRequest;
		}
	>['onSuccess'];
	useGetTaskMembers: UseMutationOptions<
		GetTaskMembersQueryResponse,
		unknown,
		GetTaskMembersPathParams
	>['onSuccess'];
	useCreateTaskMember: UseMutationOptions<
		CreateTaskMemberMutationResponse,
		unknown,
		CreateTaskMemberPathParams & {
			data?: CreateTaskMemberMutationRequest | undefined;
		}
	>['onSuccess'];
	useUpdateTaskMember: UseMutationOptions<
		UpdateTaskMemberMutationResponse,
		unknown,
		UpdateTaskMemberPathParams & {
			data?: UpdateTaskMemberMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteTaskMember: UseMutationOptions<
		DeleteTaskMemberMutationResponse,
		unknown,
		DeleteTaskMemberPathParams
	>['onSuccess'];
	useUpdateTaskMembers: UseMutationOptions<
		UpdateTaskMembersMutationResponse,
		unknown,
		{
			data: UpdateTaskMembersMutationRequest;
		}
	>['onSuccess'];
	useGetTaskEntities: UseMutationOptions<
		GetTaskEntitiesQueryResponse,
		unknown,
		GetTaskEntitiesPathParams
	>['onSuccess'];
	useCreateTasksEntity: UseMutationOptions<
		CreateTasksEntityMutationResponse,
		unknown,
		{
			data: CreateTasksEntityMutationRequest;
		}
	>['onSuccess'];
	useCreateTaskEntity: UseMutationOptions<
		CreateTaskEntityMutationResponse,
		unknown,
		CreateTaskEntityPathParams
	>['onSuccess'];
	useDeleteTaskEntity: UseMutationOptions<
		DeleteTaskEntityMutationResponse,
		unknown,
		DeleteTaskEntityPathParams
	>['onSuccess'];
	useReorderTaskEntities: UseMutationOptions<
		ReorderTaskEntitiesMutationResponse,
		unknown,
		ReorderTaskEntitiesPathParams & {
			data?: ReorderTaskEntitiesMutationRequest | undefined;
		}
	>['onSuccess'];
	useSendNotification: UseMutationOptions<
		SendNotificationMutationResponse,
		unknown,
		void
	>['onSuccess'];
	useSendPush: UseMutationOptions<
		SendPushMutationResponse,
		unknown,
		void
	>['onSuccess'];
	useGetProjectOptions: UseMutationOptions<
		GetProjectOptionsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetProjects: UseMutationOptions<
		GetProjectsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useCreateProject: UseMutationOptions<
		CreateProjectMutationResponse,
		unknown,
		{
			data: CreateProjectMutationRequest;
		}
	>['onSuccess'];
	useGetProject: UseMutationOptions<
		GetProjectQueryResponse,
		unknown,
		GetProjectPathParams
	>['onSuccess'];
	useUpdateProject: UseMutationOptions<
		UpdateProjectMutationResponse,
		unknown,
		UpdateProjectPathParams & {
			data?: UpdateProjectMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteProject: UseMutationOptions<
		DeleteProjectMutationResponse,
		unknown,
		DeleteProjectPathParams
	>['onSuccess'];
	useGetProjectTitle: UseMutationOptions<
		GetProjectTitleQueryResponse,
		unknown,
		GetProjectTitlePathParams
	>['onSuccess'];
	useGetProjectAdditionalEvents: UseMutationOptions<
		GetProjectAdditionalEventsQueryResponse,
		unknown,
		GetProjectAdditionalEventsPathParams
	>['onSuccess'];
	useGetProjectFolderId: UseMutationOptions<
		GetProjectFolderIdQueryResponse,
		unknown,
		GetProjectFolderIdPathParams
	>['onSuccess'];
	useGetProjectFinances: UseMutationOptions<
		GetProjectFinancesQueryResponse,
		unknown,
		GetProjectFinancesPathParams
	>['onSuccess'];
	useGetTopProjectByIncome: UseMutationOptions<
		GetTopProjectByIncomeQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetTopProjectByOutcome: UseMutationOptions<
		GetTopProjectByOutcomeQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useSynchronizeUnitPricesByProject: UseMutationOptions<
		SynchronizeUnitPricesByProjectMutationResponse,
		unknown,
		SynchronizeUnitPricesByProjectPathParams
	>['onSuccess'];
	useGetProjectInProgressCriteria: UseMutationOptions<
		GetProjectInProgressCriteriaQueryResponse,
		unknown,
		GetProjectInProgressCriteriaPathParams
	>['onSuccess'];
	useReorderProjects: UseMutationOptions<
		ReorderProjectsMutationResponse,
		unknown,
		{
			data: ReorderProjectsMutationRequest;
		}
	>['onSuccess'];
	useGenerateProjectContract: UseMutationOptions<
		GenerateProjectContractMutationResponse,
		unknown,
		GenerateProjectContractPathParams
	>['onSuccess'];
	useGetLabelsOnProject: UseMutationOptions<
		GetLabelsOnProjectQueryResponse,
		unknown,
		GetLabelsOnProjectPathParams
	>['onSuccess'];
	useSetLabelsOnProject: UseMutationOptions<
		SetLabelsOnProjectMutationResponse,
		unknown,
		SetLabelsOnProjectPathParams & {
			data?: SetLabelsOnProjectMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteLabelOnProject: UseMutationOptions<
		DeleteLabelOnProjectMutationResponse,
		unknown,
		DeleteLabelOnProjectPathParams
	>['onSuccess'];
	useGetGanttData: UseMutationOptions<
		GetGanttDataQueryResponse,
		unknown,
		GetGanttDataPathParams
	>['onSuccess'];
	useUpdateGanttWork: UseMutationOptions<
		UpdateGanttWorkMutationResponse,
		unknown,
		UpdateGanttWorkPathParams & {
			data?: UpdateGanttWorkMutationRequest | undefined;
		}
	>['onSuccess'];
	useCreateGanttLink: UseMutationOptions<
		CreateGanttLinkMutationResponse,
		unknown,
		{
			data: CreateGanttLinkMutationRequest;
		}
	>['onSuccess'];
	useDeleteGanttLink: UseMutationOptions<
		DeleteGanttLinkMutationResponse,
		unknown,
		DeleteGanttLinkPathParams
	>['onSuccess'];
	useGetProjectMedia: UseMutationOptions<
		GetProjectMediaQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetProjectMediaFile: UseMutationOptions<
		GetProjectMediaFileQueryResponse,
		unknown,
		GetProjectMediaFilePathParams
	>['onSuccess'];
	useCreateProjectMedia: UseMutationOptions<
		CreateProjectMediaMutationResponse,
		unknown,
		CreateProjectMediaPathParams & {
			data?: CreateProjectMediaMutationRequest | undefined;
		}
	>['onSuccess'];
	useCreateProjectMediaBulk: UseMutationOptions<
		CreateProjectMediaBulkMutationResponse,
		unknown,
		{
			data: CreateProjectMediaBulkMutationRequest;
		}
	>['onSuccess'];
	useCreateProjectMediaFromFile: UseMutationOptions<
		CreateProjectMediaFromFileMutationResponse,
		unknown,
		CreateProjectMediaFromFilePathParams & {
			data?: CreateProjectMediaFromFileMutationRequest | undefined;
		}
	>['onSuccess'];
	useCreateManyProjectMediaFromFile: UseMutationOptions<
		CreateManyProjectMediaFromFileMutationResponse,
		unknown,
		{
			data: CreateManyProjectMediaFromFileMutationRequest;
		}
	>['onSuccess'];
	useUpdateProjectMedia: UseMutationOptions<
		UpdateProjectMediaMutationResponse,
		unknown,
		UpdateProjectMediaPathParams & {
			data?: UpdateProjectMediaMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteProjectMedia: UseMutationOptions<
		DeleteProjectMediaMutationResponse,
		unknown,
		DeleteProjectMediaPathParams
	>['onSuccess'];
	useGetProjectReportOptions: UseMutationOptions<
		GetProjectReportOptionsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetProjectReports: UseMutationOptions<
		GetProjectReportsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetProjectReport: UseMutationOptions<
		GetProjectReportQueryResponse,
		unknown,
		GetProjectReportPathParams
	>['onSuccess'];
	useUpdateProjectReport: UseMutationOptions<
		UpdateProjectReportMutationResponse,
		unknown,
		UpdateProjectReportPathParams & {
			data?: UpdateProjectReportMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteProjectReport: UseMutationOptions<
		DeleteProjectReportMutationResponse,
		unknown,
		DeleteProjectReportPathParams
	>['onSuccess'];
	useCreateProjectReport: UseMutationOptions<
		CreateProjectReportMutationResponse,
		unknown,
		CreateProjectReportPathParams & {
			data?: CreateProjectReportMutationRequest | undefined;
		}
	>['onSuccess'];
	useGetProjectStageOptions: UseMutationOptions<
		GetProjectStageOptionsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetProjectStages: UseMutationOptions<
		GetProjectStagesQueryResponse,
		unknown,
		GetProjectStagesPathParams
	>['onSuccess'];
	useGetProjectStage: UseMutationOptions<
		GetProjectStageQueryResponse,
		unknown,
		GetProjectStagePathParams
	>['onSuccess'];
	useUpdateProjectStage: UseMutationOptions<
		UpdateProjectStageMutationResponse,
		unknown,
		UpdateProjectStagePathParams & {
			data?: UpdateProjectStageMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteProjectStage: UseMutationOptions<
		DeleteProjectStageMutationResponse,
		unknown,
		DeleteProjectStagePathParams
	>['onSuccess'];
	useCreateProjectStage: UseMutationOptions<
		CreateProjectStageMutationResponse,
		unknown,
		CreateProjectStagePathParams & {
			data?: CreateProjectStageMutationRequest | undefined;
		}
	>['onSuccess'];
	useReorderProjectStages: UseMutationOptions<
		ReorderProjectStagesMutationResponse,
		unknown,
		{
			data: ReorderProjectStagesMutationRequest;
		}
	>['onSuccess'];
	useGetProjectWorkOptions: UseMutationOptions<
		GetProjectWorkOptionsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetProjectWorks: UseMutationOptions<
		GetProjectWorksQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetProjectWork: UseMutationOptions<
		GetProjectWorkQueryResponse,
		unknown,
		GetProjectWorkPathParams
	>['onSuccess'];
	useUpdateProjectWork: UseMutationOptions<
		UpdateProjectWorkMutationResponse,
		unknown,
		UpdateProjectWorkPathParams & {
			data?: UpdateProjectWorkMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteProjectWork: UseMutationOptions<
		DeleteProjectWorkMutationResponse,
		unknown,
		DeleteProjectWorkPathParams
	>['onSuccess'];
	useCreateProjectWork: UseMutationOptions<
		CreateProjectWorkMutationResponse,
		unknown,
		CreateProjectWorkPathParams & {
			data?: CreateProjectWorkMutationRequest | undefined;
		}
	>['onSuccess'];
	useSwapProjectWork: UseMutationOptions<
		SwapProjectWorkMutationResponse,
		unknown,
		SwapProjectWorkPathParams & {
			data?: SwapProjectWorkMutationRequest | undefined;
		}
	>['onSuccess'];
	useReorderProjectWorks: UseMutationOptions<
		ReorderProjectWorksMutationResponse,
		unknown,
		{
			data: ReorderProjectWorksMutationRequest;
		}
	>['onSuccess'];
	useDeleteProjectWorkDependency: UseMutationOptions<
		DeleteProjectWorkDependencyMutationResponse,
		unknown,
		DeleteProjectWorkDependencyPathParams & {
			data?: DeleteProjectWorkDependencyMutationRequest | undefined;
		}
	>['onSuccess'];
	useGetProjectResources: UseMutationOptions<
		GetProjectResourcesQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetProjectResource: UseMutationOptions<
		GetProjectResourceQueryResponse,
		unknown,
		GetProjectResourcePathParams
	>['onSuccess'];
	useUpdateProjectResource: UseMutationOptions<
		UpdateProjectResourceMutationResponse,
		unknown,
		UpdateProjectResourcePathParams & {
			data?: UpdateProjectResourceMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteProjectResource: UseMutationOptions<
		DeleteProjectResourceMutationResponse,
		unknown,
		DeleteProjectResourcePathParams
	>['onSuccess'];
	useCreateProjectResource: UseMutationOptions<
		CreateProjectResourceMutationResponse,
		unknown,
		CreateProjectResourcePathParams & {
			data?: CreateProjectResourceMutationRequest | undefined;
		}
	>['onSuccess'];
	useGetProjectDocumentationFiles: UseMutationOptions<
		GetProjectDocumentationFilesQueryResponse,
		unknown,
		GetProjectDocumentationFilesPathParams
	>['onSuccess'];
	useCreateProjectDocumentationFile: UseMutationOptions<
		CreateProjectDocumentationFileMutationResponse,
		unknown,
		CreateProjectDocumentationFilePathParams & {
			data?: CreateProjectDocumentationFileMutationRequest | undefined;
		}
	>['onSuccess'];
	useUpdateProjectDocumentationFile: UseMutationOptions<
		UpdateProjectDocumentationFileMutationResponse,
		unknown,
		UpdateProjectDocumentationFilePathParams & {
			data?: UpdateProjectDocumentationFileMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteProjectDocumentationFile: UseMutationOptions<
		DeleteProjectDocumentationFileMutationResponse,
		unknown,
		DeleteProjectDocumentationFilePathParams
	>['onSuccess'];
	useGetConfigurationDocumentTemplates: UseMutationOptions<
		GetConfigurationDocumentTemplatesQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useCreateConfigurationDocumentTemplate: UseMutationOptions<
		CreateConfigurationDocumentTemplateMutationResponse,
		unknown,
		{
			data: CreateConfigurationDocumentTemplateMutationRequest;
		}
	>['onSuccess'];
	useGetConfigurationDocumentTemplate: UseMutationOptions<
		GetConfigurationDocumentTemplateQueryResponse,
		unknown,
		GetConfigurationDocumentTemplatePathParams
	>['onSuccess'];
	useUpdateConfigurationDocumentTemplate: UseMutationOptions<
		UpdateConfigurationDocumentTemplateMutationResponse,
		unknown,
		UpdateConfigurationDocumentTemplatePathParams & {
			data?: UpdateConfigurationDocumentTemplateMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteConfigurationDocumentTemplate: UseMutationOptions<
		DeleteConfigurationDocumentTemplateMutationResponse,
		unknown,
		DeleteConfigurationDocumentTemplatePathParams
	>['onSuccess'];
	useGetProjectAgreementsOptions: UseMutationOptions<
		GetProjectAgreementsOptionsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetProjectAgreements: UseMutationOptions<
		GetProjectAgreementsQueryResponse,
		unknown,
		GetProjectAgreementsPathParams
	>['onSuccess'];
	useCreateProjectAgreement: UseMutationOptions<
		CreateProjectAgreementMutationResponse,
		unknown,
		CreateProjectAgreementPathParams & {
			data?: CreateProjectAgreementMutationRequest | undefined;
		}
	>['onSuccess'];
	useGetProjectAgreement: UseMutationOptions<
		GetProjectAgreementQueryResponse,
		unknown,
		GetProjectAgreementPathParams
	>['onSuccess'];
	useUpdateProjectAgreement: UseMutationOptions<
		UpdateProjectAgreementMutationResponse,
		unknown,
		UpdateProjectAgreementPathParams & {
			data?: UpdateProjectAgreementMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteProjectAgreement: UseMutationOptions<
		DeleteProjectAgreementMutationResponse,
		unknown,
		DeleteProjectAgreementPathParams
	>['onSuccess'];
	useGenerateProjectAgreementDocument: UseMutationOptions<
		GenerateProjectAgreementDocumentMutationResponse,
		unknown,
		GenerateProjectAgreementDocumentPathParams
	>['onSuccess'];
	useGetProjectSpecificationLineOptions: UseMutationOptions<
		GetProjectSpecificationLineOptionsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetProjectSpecificationLines: UseMutationOptions<
		GetProjectSpecificationLinesQueryResponse,
		unknown,
		GetProjectSpecificationLinesPathParams
	>['onSuccess'];
	useCreateProjectSpecificationLine: UseMutationOptions<
		CreateProjectSpecificationLineMutationResponse,
		unknown,
		CreateProjectSpecificationLinePathParams & {
			data?: CreateProjectSpecificationLineMutationRequest | undefined;
		}
	>['onSuccess'];
	useGetProjectSpecificationLine: UseMutationOptions<
		GetProjectSpecificationLineQueryResponse,
		unknown,
		GetProjectSpecificationLinePathParams
	>['onSuccess'];
	useCreateProjectSpecificationLines: UseMutationOptions<
		CreateProjectSpecificationLinesMutationResponse,
		unknown,
		CreateProjectSpecificationLinesPathParams & {
			data?: CreateProjectSpecificationLinesMutationRequest | undefined;
		}
	>['onSuccess'];
	useHandleProjectSpecificationLines: UseMutationOptions<
		HandleProjectSpecificationLinesMutationResponse,
		unknown,
		HandleProjectSpecificationLinesPathParams & {
			data?: HandleProjectSpecificationLinesMutationRequest | undefined;
		}
	>['onSuccess'];
	useReorderProjectSpecificationLines: UseMutationOptions<
		ReorderProjectSpecificationLinesMutationResponse,
		unknown,
		ReorderProjectSpecificationLinesPathParams & {
			data?: ReorderProjectSpecificationLinesMutationRequest | undefined;
		}
	>['onSuccess'];
	useImportSpecification: UseMutationOptions<
		ImportSpecificationMutationResponse,
		unknown,
		ImportSpecificationPathParams
	>['onSuccess'];
	useExportSpecification: UseMutationOptions<
		ExportSpecificationMutationResponse,
		unknown,
		ExportSpecificationPathParams
	>['onSuccess'];
	useUpdateProjectSpecificationLine: UseMutationOptions<
		UpdateProjectSpecificationLineMutationResponse,
		unknown,
		UpdateProjectSpecificationLinePathParams & {
			data?: UpdateProjectSpecificationLineMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteProjectSpecificationLine: UseMutationOptions<
		DeleteProjectSpecificationLineMutationResponse,
		unknown,
		DeleteProjectSpecificationLinePathParams
	>['onSuccess'];
	useGetProjectAgreementOnSpecificationLines: UseMutationOptions<
		GetProjectAgreementOnSpecificationLinesQueryResponse,
		unknown,
		GetProjectAgreementOnSpecificationLinesPathParams
	>['onSuccess'];
	useCreateProjectAgreementOnSpecificationLine: UseMutationOptions<
		CreateProjectAgreementOnSpecificationLineMutationResponse,
		unknown,
		CreateProjectAgreementOnSpecificationLinePathParams & {
			data?:
				| CreateProjectAgreementOnSpecificationLineMutationRequest
				| undefined;
		}
	>['onSuccess'];
	useGetProjectAgreementOnSpecificationLine: UseMutationOptions<
		GetProjectAgreementOnSpecificationLineQueryResponse,
		unknown,
		GetProjectAgreementOnSpecificationLinePathParams
	>['onSuccess'];
	useUpdateProjectAgreementOnSpecificationLine: UseMutationOptions<
		UpdateProjectAgreementOnSpecificationLineMutationResponse,
		unknown,
		UpdateProjectAgreementOnSpecificationLinePathParams & {
			data?:
				| UpdateProjectAgreementOnSpecificationLineMutationRequest
				| undefined;
		}
	>['onSuccess'];
	useDeleteProjectAgreementOnSpecificationLine: UseMutationOptions<
		DeleteProjectAgreementOnSpecificationLineMutationResponse,
		unknown,
		DeleteProjectAgreementOnSpecificationLinePathParams
	>['onSuccess'];
	useGetProjectSpecificationSections: UseMutationOptions<
		GetProjectSpecificationSectionsQueryResponse,
		unknown,
		GetProjectSpecificationSectionsPathParams
	>['onSuccess'];
	useCreateProjectSpecificationSection: UseMutationOptions<
		CreateProjectSpecificationSectionMutationResponse,
		unknown,
		CreateProjectSpecificationSectionPathParams & {
			data?: CreateProjectSpecificationSectionMutationRequest | undefined;
		}
	>['onSuccess'];
	useCreateProjectSpecificationSections: UseMutationOptions<
		CreateProjectSpecificationSectionsMutationResponse,
		unknown,
		CreateProjectSpecificationSectionsPathParams & {
			data?: CreateProjectSpecificationSectionsMutationRequest | undefined;
		}
	>['onSuccess'];
	useHandleProjectSpecificationSections: UseMutationOptions<
		HandleProjectSpecificationSectionsMutationResponse,
		unknown,
		HandleProjectSpecificationSectionsPathParams & {
			data?: HandleProjectSpecificationSectionsMutationRequest | undefined;
		}
	>['onSuccess'];
	useReorderProjectSpecificationSections: UseMutationOptions<
		ReorderProjectSpecificationSectionsMutationResponse,
		unknown,
		ReorderProjectSpecificationSectionsPathParams & {
			data?: ReorderProjectSpecificationSectionsMutationRequest | undefined;
		}
	>['onSuccess'];
	useUpdateProjectSpecificationSection: UseMutationOptions<
		UpdateProjectSpecificationSectionMutationResponse,
		unknown,
		UpdateProjectSpecificationSectionPathParams & {
			data?: UpdateProjectSpecificationSectionMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteProjectSpecificationSection: UseMutationOptions<
		DeleteProjectSpecificationSectionMutationResponse,
		unknown,
		DeleteProjectSpecificationSectionPathParams
	>['onSuccess'];
	useGetArchitecturalProjectOptions: UseMutationOptions<
		GetArchitecturalProjectOptionsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetArchitecturalProjects: UseMutationOptions<
		GetArchitecturalProjectsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useCreateArchitecturalProject: UseMutationOptions<
		CreateArchitecturalProjectMutationResponse,
		unknown,
		{
			data: CreateArchitecturalProjectMutationRequest;
		}
	>['onSuccess'];
	useGetArchitecturalProject: UseMutationOptions<
		GetArchitecturalProjectQueryResponse,
		unknown,
		GetArchitecturalProjectPathParams
	>['onSuccess'];
	useUpdateArchitecturalProject: UseMutationOptions<
		UpdateArchitecturalProjectMutationResponse,
		unknown,
		UpdateArchitecturalProjectPathParams & {
			data?: UpdateArchitecturalProjectMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteArchitecturalProject: UseMutationOptions<
		DeleteArchitecturalProjectMutationResponse,
		unknown,
		DeleteArchitecturalProjectPathParams
	>['onSuccess'];
	useReorderArchitecturalProjects: UseMutationOptions<
		ReorderArchitecturalProjectsMutationResponse,
		unknown,
		{
			data: ReorderArchitecturalProjectsMutationRequest;
		}
	>['onSuccess'];
	useUnlinkArchitecturalProject: UseMutationOptions<
		UnlinkArchitecturalProjectMutationResponse,
		unknown,
		UnlinkArchitecturalProjectPathParams & {
			data?: UnlinkArchitecturalProjectMutationRequest | undefined;
		}
	>['onSuccess'];
	useLinkArchitecturalProject: UseMutationOptions<
		LinkArchitecturalProjectMutationResponse,
		unknown,
		LinkArchitecturalProjectPathParams & {
			data?: LinkArchitecturalProjectMutationRequest | undefined;
		}
	>['onSuccess'];
	useGetLabelsOnArchitecturalProject: UseMutationOptions<
		GetLabelsOnArchitecturalProjectQueryResponse,
		unknown,
		GetLabelsOnArchitecturalProjectPathParams
	>['onSuccess'];
	useSetLabelsOnArchitecturalProject: UseMutationOptions<
		SetLabelsOnArchitecturalProjectMutationResponse,
		unknown,
		SetLabelsOnArchitecturalProjectPathParams & {
			data?: SetLabelsOnArchitecturalProjectMutationRequest | undefined;
		}
	>['onSuccess'];
	useGenerateArchitecturalProjectContract: UseMutationOptions<
		GenerateArchitecturalProjectContractMutationResponse,
		unknown,
		GenerateArchitecturalProjectContractPathParams
	>['onSuccess'];
	useDeleteLabelOnArchitecturalProject: UseMutationOptions<
		DeleteLabelOnArchitecturalProjectMutationResponse,
		unknown,
		DeleteLabelOnArchitecturalProjectPathParams
	>['onSuccess'];
	useGetArchitecturalProjectMembers: UseMutationOptions<
		GetArchitecturalProjectMembersQueryResponse,
		unknown,
		GetArchitecturalProjectMembersPathParams
	>['onSuccess'];
	useCreateArchitecturalProjectMember: UseMutationOptions<
		CreateArchitecturalProjectMemberMutationResponse,
		unknown,
		CreateArchitecturalProjectMemberPathParams & {
			data?: CreateArchitecturalProjectMemberMutationRequest | undefined;
		}
	>['onSuccess'];
	useGetArchitecturalProjectMember: UseMutationOptions<
		GetArchitecturalProjectMemberQueryResponse,
		unknown,
		GetArchitecturalProjectMemberPathParams
	>['onSuccess'];
	useUpdateArchitecturalProjectMember: UseMutationOptions<
		UpdateArchitecturalProjectMemberMutationResponse,
		unknown,
		UpdateArchitecturalProjectMemberPathParams & {
			data?: UpdateArchitecturalProjectMemberMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteArchitecturalProjectMember: UseMutationOptions<
		DeleteArchitecturalProjectMemberMutationResponse,
		unknown,
		DeleteArchitecturalProjectMemberPathParams
	>['onSuccess'];
	useDownloadAttachmentsAsZip: UseMutationOptions<
		DownloadAttachmentsAsZipQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetAttachments: UseMutationOptions<
		GetAttachmentsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useCreateAttachment: UseMutationOptions<
		CreateAttachmentMutationResponse,
		unknown,
		{
			data: CreateAttachmentMutationRequest;
		}
	>['onSuccess'];
	useGetAttachment: UseMutationOptions<
		GetAttachmentQueryResponse,
		unknown,
		GetAttachmentPathParams
	>['onSuccess'];
	useUpdateAttachment: UseMutationOptions<
		UpdateAttachmentMutationResponse,
		unknown,
		UpdateAttachmentPathParams & {
			data?: UpdateAttachmentMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteAttachment: UseMutationOptions<
		DeleteAttachmentMutationResponse,
		unknown,
		DeleteAttachmentPathParams
	>['onSuccess'];
	useCreateAttachments: UseMutationOptions<
		CreateAttachmentsMutationResponse,
		unknown,
		{
			data: CreateAttachmentsMutationRequest;
		}
	>['onSuccess'];
	useGetAuditTrails: UseMutationOptions<
		GetAuditTrailsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetSupplyOrderItems: UseMutationOptions<
		GetSupplyOrderItemsQueryResponse,
		unknown,
		GetSupplyOrderItemsPathParams
	>['onSuccess'];
	useCreateSupplyOrderItem: UseMutationOptions<
		CreateSupplyOrderItemMutationResponse,
		unknown,
		CreateSupplyOrderItemPathParams & {
			data?: CreateSupplyOrderItemMutationRequest | undefined;
		}
	>['onSuccess'];
	useGetSupplyOrderItem: UseMutationOptions<
		GetSupplyOrderItemQueryResponse,
		unknown,
		GetSupplyOrderItemPathParams
	>['onSuccess'];
	useUpdateSupplyOrderItem: UseMutationOptions<
		UpdateSupplyOrderItemMutationResponse,
		unknown,
		UpdateSupplyOrderItemPathParams & {
			data?: UpdateSupplyOrderItemMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteSupplyOrderItem: UseMutationOptions<
		DeleteSupplyOrderItemMutationResponse,
		unknown,
		DeleteSupplyOrderItemPathParams
	>['onSuccess'];
	useGetSupplyOrdersOptions: UseMutationOptions<
		GetSupplyOrdersOptionsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetSupplyOrders: UseMutationOptions<
		GetSupplyOrdersQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useCreateSupplyOrder: UseMutationOptions<
		CreateSupplyOrderMutationResponse,
		unknown,
		{
			data: CreateSupplyOrderMutationRequest;
		}
	>['onSuccess'];
	useGetSupplyOrderDeliveriesCount: UseMutationOptions<
		GetSupplyOrderDeliveriesCountQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetSupplyOrderDeliveryEvents: UseMutationOptions<
		GetSupplyOrderDeliveryEventsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetSupplyOrder: UseMutationOptions<
		GetSupplyOrderQueryResponse,
		unknown,
		GetSupplyOrderPathParams
	>['onSuccess'];
	useUpdateSupplyOrder: UseMutationOptions<
		UpdateSupplyOrderMutationResponse,
		unknown,
		UpdateSupplyOrderPathParams & {
			data?: UpdateSupplyOrderMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteSupplyOrder: UseMutationOptions<
		DeleteSupplyOrderMutationResponse,
		unknown,
		DeleteSupplyOrderPathParams
	>['onSuccess'];
	useGetSupplyRequestsOptions: UseMutationOptions<
		GetSupplyRequestsOptionsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetSupplyRequests: UseMutationOptions<
		GetSupplyRequestsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useCreateSupplyRequest: UseMutationOptions<
		CreateSupplyRequestMutationResponse,
		unknown,
		{
			data: CreateSupplyRequestMutationRequest;
		}
	>['onSuccess'];
	useGetSupplyRequest: UseMutationOptions<
		GetSupplyRequestQueryResponse,
		unknown,
		GetSupplyRequestPathParams
	>['onSuccess'];
	useUpdateSupplyRequest: UseMutationOptions<
		UpdateSupplyRequestMutationResponse,
		unknown,
		UpdateSupplyRequestPathParams & {
			data?: UpdateSupplyRequestMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteSupplyRequest: UseMutationOptions<
		DeleteSupplyRequestMutationResponse,
		unknown,
		DeleteSupplyRequestPathParams
	>['onSuccess'];
	useGetWorkActItems: UseMutationOptions<
		GetWorkActItemsQueryResponse,
		unknown,
		GetWorkActItemsPathParams
	>['onSuccess'];
	useCreateWorkActItem: UseMutationOptions<
		CreateWorkActItemMutationResponse,
		unknown,
		CreateWorkActItemPathParams & {
			data?: CreateWorkActItemMutationRequest | undefined;
		}
	>['onSuccess'];
	useGetWorkActItem: UseMutationOptions<
		GetWorkActItemQueryResponse,
		unknown,
		GetWorkActItemPathParams
	>['onSuccess'];
	useUpdateWorkActItem: UseMutationOptions<
		UpdateWorkActItemMutationResponse,
		unknown,
		UpdateWorkActItemPathParams & {
			data?: UpdateWorkActItemMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteWorkActItem: UseMutationOptions<
		DeleteWorkActItemMutationResponse,
		unknown,
		DeleteWorkActItemPathParams
	>['onSuccess'];
	useGetWorkActsOptions: UseMutationOptions<
		GetWorkActsOptionsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetWorkActs: UseMutationOptions<
		GetWorkActsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useCreateWorkAct: UseMutationOptions<
		CreateWorkActMutationResponse,
		unknown,
		{
			data: CreateWorkActMutationRequest;
		}
	>['onSuccess'];
	useGetWorkAct: UseMutationOptions<
		GetWorkActQueryResponse,
		unknown,
		GetWorkActPathParams
	>['onSuccess'];
	useUpdateWorkAct: UseMutationOptions<
		UpdateWorkActMutationResponse,
		unknown,
		UpdateWorkActPathParams & {
			data?: UpdateWorkActMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteWorkAct: UseMutationOptions<
		DeleteWorkActMutationResponse,
		unknown,
		DeleteWorkActPathParams
	>['onSuccess'];
	useGetContactsOptions: UseMutationOptions<
		GetContactsOptionsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetContacts: UseMutationOptions<
		GetContactsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useCreateContact: UseMutationOptions<
		CreateContactMutationResponse,
		unknown,
		{
			data: CreateContactMutationRequest;
		}
	>['onSuccess'];
	useGetContact: UseMutationOptions<
		GetContactQueryResponse,
		unknown,
		GetContactPathParams
	>['onSuccess'];
	useUpdateContact: UseMutationOptions<
		UpdateContactMutationResponse,
		unknown,
		UpdateContactPathParams & {
			data?: UpdateContactMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteContact: UseMutationOptions<
		DeleteContactMutationResponse,
		unknown,
		DeleteContactPathParams
	>['onSuccess'];
	useGetContactSocialNetworks: UseMutationOptions<
		GetContactSocialNetworksQueryResponse,
		unknown,
		GetContactSocialNetworksPathParams
	>['onSuccess'];
	useCreateContactSocialNetwork: UseMutationOptions<
		CreateContactSocialNetworkMutationResponse,
		unknown,
		CreateContactSocialNetworkPathParams & {
			data?: CreateContactSocialNetworkMutationRequest | undefined;
		}
	>['onSuccess'];
	useGetContactSocialNetwork: UseMutationOptions<
		GetContactSocialNetworkQueryResponse,
		unknown,
		GetContactSocialNetworkPathParams
	>['onSuccess'];
	useUpdateContactSocialNetwork: UseMutationOptions<
		UpdateContactSocialNetworkMutationResponse,
		unknown,
		UpdateContactSocialNetworkPathParams & {
			data?: UpdateContactSocialNetworkMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteContactSocialNetwork: UseMutationOptions<
		DeleteContactSocialNetworkMutationResponse,
		unknown,
		DeleteContactSocialNetworkPathParams
	>['onSuccess'];
	useGetCounterpartyOptions: UseMutationOptions<
		GetCounterpartyOptionsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetCounterparties: UseMutationOptions<
		GetCounterpartiesQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useCreateCounterparty: UseMutationOptions<
		CreateCounterpartyMutationResponse,
		unknown,
		{
			data: CreateCounterpartyMutationRequest;
		}
	>['onSuccess'];
	useGetCounterparty: UseMutationOptions<
		GetCounterpartyQueryResponse,
		unknown,
		GetCounterpartyPathParams
	>['onSuccess'];
	useUpdateCounterparty: UseMutationOptions<
		UpdateCounterpartyMutationResponse,
		unknown,
		UpdateCounterpartyPathParams & {
			data?: UpdateCounterpartyMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteCounterparty: UseMutationOptions<
		DeleteCounterpartyMutationResponse,
		unknown,
		DeleteCounterpartyPathParams
	>['onSuccess'];
	useGetCounterpartyContacts: UseMutationOptions<
		GetCounterpartyContactsQueryResponse,
		unknown,
		GetCounterpartyContactsPathParams
	>['onSuccess'];
	useCreateCounterpartyContact: UseMutationOptions<
		CreateCounterpartyContactMutationResponse,
		unknown,
		CreateCounterpartyContactPathParams & {
			data?: CreateCounterpartyContactMutationRequest | undefined;
		}
	>['onSuccess'];
	useGetCounterpartyContact: UseMutationOptions<
		GetCounterpartyContactQueryResponse,
		unknown,
		GetCounterpartyContactPathParams
	>['onSuccess'];
	useUpdateCounterpartyContact: UseMutationOptions<
		UpdateCounterpartyContactMutationResponse,
		unknown,
		UpdateCounterpartyContactPathParams & {
			data?: UpdateCounterpartyContactMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteCounterpartyContact: UseMutationOptions<
		DeleteCounterpartyContactMutationResponse,
		unknown,
		DeleteCounterpartyContactPathParams
	>['onSuccess'];
	useGetCashFlowReport: UseMutationOptions<
		GetCashFlowReportQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetPnLReport: UseMutationOptions<
		GetPnLReportQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetPnLReportByProject: UseMutationOptions<
		GetPnLReportByProjectQueryResponse,
		unknown,
		GetPnLReportByProjectPathParams
	>['onSuccess'];
	useGetIncomes: UseMutationOptions<
		GetIncomesQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetOutcomes: UseMutationOptions<
		GetOutcomesQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetBalance: UseMutationOptions<
		GetBalanceQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetProjectLabels: UseMutationOptions<
		GetProjectLabelsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useCreateProjectLabel: UseMutationOptions<
		CreateProjectLabelMutationResponse,
		unknown,
		{
			data: CreateProjectLabelMutationRequest;
		}
	>['onSuccess'];
	useUpdateProjectLabel: UseMutationOptions<
		UpdateProjectLabelMutationResponse,
		unknown,
		UpdateProjectLabelPathParams & {
			data?: UpdateProjectLabelMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteProjectLabel: UseMutationOptions<
		DeleteProjectLabelMutationResponse,
		unknown,
		DeleteProjectLabelPathParams
	>['onSuccess'];
	useGetProjectStageChecklistItems: UseMutationOptions<
		GetProjectStageChecklistItemsQueryResponse,
		unknown,
		GetProjectStageChecklistItemsPathParams
	>['onSuccess'];
	useCreateProjectStageChecklistItem: UseMutationOptions<
		CreateProjectStageChecklistItemMutationResponse,
		unknown,
		CreateProjectStageChecklistItemPathParams & {
			data?: CreateProjectStageChecklistItemMutationRequest | undefined;
		}
	>['onSuccess'];
	useUpdateProjectStageChecklistItem: UseMutationOptions<
		UpdateProjectStageChecklistItemMutationResponse,
		unknown,
		UpdateProjectStageChecklistItemPathParams & {
			data?: UpdateProjectStageChecklistItemMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteProjectStageChecklistItem: UseMutationOptions<
		DeleteProjectStageChecklistItemMutationResponse,
		unknown,
		DeleteProjectStageChecklistItemPathParams
	>['onSuccess'];
	useReorderProjectStageChecklists: UseMutationOptions<
		ReorderProjectStageChecklistsMutationResponse,
		unknown,
		{
			data: ReorderProjectStageChecklistsMutationRequest;
		}
	>['onSuccess'];
	useGetProjectContacts: UseMutationOptions<
		GetProjectContactsQueryResponse,
		unknown,
		GetProjectContactsPathParams
	>['onSuccess'];
	useCreateProjectContacts: UseMutationOptions<
		CreateProjectContactsMutationResponse,
		unknown,
		CreateProjectContactsPathParams & {
			data?: CreateProjectContactsMutationRequest | undefined;
		}
	>['onSuccess'];
	useGetProjectContact: UseMutationOptions<
		GetProjectContactQueryResponse,
		unknown,
		GetProjectContactPathParams
	>['onSuccess'];
	useUpdateProjectContact: UseMutationOptions<
		UpdateProjectContactMutationResponse,
		unknown,
		UpdateProjectContactPathParams & {
			data?: UpdateProjectContactMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteProjectContact: UseMutationOptions<
		DeleteProjectContactMutationResponse,
		unknown,
		DeleteProjectContactPathParams
	>['onSuccess'];
	useGetProjectMembers: UseMutationOptions<
		GetProjectMembersQueryResponse,
		unknown,
		GetProjectMembersPathParams
	>['onSuccess'];
	useCreateProjectMember: UseMutationOptions<
		CreateProjectMemberMutationResponse,
		unknown,
		CreateProjectMemberPathParams & {
			data?: CreateProjectMemberMutationRequest | undefined;
		}
	>['onSuccess'];
	useGetProjectMember: UseMutationOptions<
		GetProjectMemberQueryResponse,
		unknown,
		GetProjectMemberPathParams
	>['onSuccess'];
	useDeleteProjectMember: UseMutationOptions<
		DeleteProjectMemberMutationResponse,
		unknown,
		DeleteProjectMemberPathParams
	>['onSuccess'];
	useGetProjectWorkChecklistItems: UseMutationOptions<
		GetProjectWorkChecklistItemsQueryResponse,
		unknown,
		GetProjectWorkChecklistItemsPathParams
	>['onSuccess'];
	useCreateProjectWorkChecklistItem: UseMutationOptions<
		CreateProjectWorkChecklistItemMutationResponse,
		unknown,
		CreateProjectWorkChecklistItemPathParams & {
			data?: CreateProjectWorkChecklistItemMutationRequest | undefined;
		}
	>['onSuccess'];
	useUpdateProjectWorkChecklistItem: UseMutationOptions<
		UpdateProjectWorkChecklistItemMutationResponse,
		unknown,
		UpdateProjectWorkChecklistItemPathParams & {
			data?: UpdateProjectWorkChecklistItemMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteProjectWorkChecklistItem: UseMutationOptions<
		DeleteProjectWorkChecklistItemMutationResponse,
		unknown,
		DeleteProjectWorkChecklistItemPathParams
	>['onSuccess'];
	useReorderProjectWorkChecklists: UseMutationOptions<
		ReorderProjectWorkChecklistsMutationResponse,
		unknown,
		{
			data: ReorderProjectWorkChecklistsMutationRequest;
		}
	>['onSuccess'];
	useGetProjectIssues: UseMutationOptions<
		GetProjectIssuesQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetProjectIssue: UseMutationOptions<
		GetProjectIssueQueryResponse,
		unknown,
		GetProjectIssuePathParams
	>['onSuccess'];
	useUpdateProjectIssue: UseMutationOptions<
		UpdateProjectIssueMutationResponse,
		unknown,
		UpdateProjectIssuePathParams & {
			data?: UpdateProjectIssueMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteProjectIssue: UseMutationOptions<
		DeleteProjectIssueMutationResponse,
		unknown,
		DeleteProjectIssuePathParams
	>['onSuccess'];
	useCreateProjectIssue: UseMutationOptions<
		CreateProjectIssueMutationResponse,
		unknown,
		CreateProjectIssuePathParams & {
			data?: CreateProjectIssueMutationRequest | undefined;
		}
	>['onSuccess'];
	useGetResourceSuppliers: UseMutationOptions<
		GetResourceSuppliersQueryResponse,
		unknown,
		GetResourceSuppliersPathParams
	>['onSuccess'];
	useCreateResourceSupplier: UseMutationOptions<
		CreateResourceSupplierMutationResponse,
		unknown,
		CreateResourceSupplierPathParams & {
			data?: CreateResourceSupplierMutationRequest | undefined;
		}
	>['onSuccess'];
	useGetResourceSupplier: UseMutationOptions<
		GetResourceSupplierQueryResponse,
		unknown,
		GetResourceSupplierPathParams
	>['onSuccess'];
	useUpdateResourceSupplier: UseMutationOptions<
		UpdateResourceSupplierMutationResponse,
		unknown,
		UpdateResourceSupplierPathParams & {
			data?: UpdateResourceSupplierMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteResourceSupplier: UseMutationOptions<
		DeleteResourceSupplierMutationResponse,
		unknown,
		DeleteResourceSupplierPathParams
	>['onSuccess'];
	useGetResourcesOptions: UseMutationOptions<
		GetResourcesOptionsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetResources: UseMutationOptions<
		GetResourcesQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useCreateResource: UseMutationOptions<
		CreateResourceMutationResponse,
		unknown,
		{
			data: CreateResourceMutationRequest;
		}
	>['onSuccess'];
	useGetResource: UseMutationOptions<
		GetResourceQueryResponse,
		unknown,
		GetResourcePathParams
	>['onSuccess'];
	useUpdateResource: UseMutationOptions<
		UpdateResourceMutationResponse,
		unknown,
		UpdateResourcePathParams & {
			data?: UpdateResourceMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteResource: UseMutationOptions<
		DeleteResourceMutationResponse,
		unknown,
		DeleteResourcePathParams
	>['onSuccess'];
	useGetStageWorks: UseMutationOptions<
		GetStageWorksQueryResponse,
		unknown,
		GetStageWorksPathParams
	>['onSuccess'];
	useCreateStageWork: UseMutationOptions<
		CreateStageWorkMutationResponse,
		unknown,
		CreateStageWorkPathParams & {
			data?: CreateStageWorkMutationRequest | undefined;
		}
	>['onSuccess'];
	useGetStageWork: UseMutationOptions<
		GetStageWorkQueryResponse,
		unknown,
		GetStageWorkPathParams
	>['onSuccess'];
	useUpdateStageWork: UseMutationOptions<
		UpdateStageWorkMutationResponse,
		unknown,
		UpdateStageWorkPathParams & {
			data?: UpdateStageWorkMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteStageWork: UseMutationOptions<
		DeleteStageWorkMutationResponse,
		unknown,
		DeleteStageWorkPathParams
	>['onSuccess'];
	useGetStagesOptions: UseMutationOptions<
		GetStagesOptionsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetStages: UseMutationOptions<
		GetStagesQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useCreateStage: UseMutationOptions<
		CreateStageMutationResponse,
		unknown,
		{
			data: CreateStageMutationRequest;
		}
	>['onSuccess'];
	useGetStage: UseMutationOptions<
		GetStageQueryResponse,
		unknown,
		GetStagePathParams
	>['onSuccess'];
	useUpdateStage: UseMutationOptions<
		UpdateStageMutationResponse,
		unknown,
		UpdateStagePathParams & {
			data?: UpdateStageMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteStage: UseMutationOptions<
		DeleteStageMutationResponse,
		unknown,
		DeleteStagePathParams
	>['onSuccess'];
	useGetFiles: UseMutationOptions<
		GetFilesQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useCreateFile: UseMutationOptions<
		CreateFileMutationResponse,
		unknown,
		{
			data: CreateFileMutationRequest;
		}
	>['onSuccess'];
	useGetFile: UseMutationOptions<
		GetFileQueryResponse,
		unknown,
		GetFilePathParams
	>['onSuccess'];
	useUpdateFile: UseMutationOptions<
		UpdateFileMutationResponse,
		unknown,
		UpdateFilePathParams & {
			data?: UpdateFileMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteFile: UseMutationOptions<
		DeleteFileMutationResponse,
		unknown,
		DeleteFilePathParams
	>['onSuccess'];
	useCreateFiles: UseMutationOptions<
		CreateFilesMutationResponse,
		unknown,
		{
			data: CreateFilesMutationRequest;
		}
	>['onSuccess'];
	useUpdateFiles: UseMutationOptions<
		UpdateFilesMutationResponse,
		unknown,
		{
			data: UpdateFilesMutationRequest;
		}
	>['onSuccess'];
	useDeleteFiles: UseMutationOptions<
		DeleteFilesMutationResponse,
		unknown,
		{
			data: DeleteFilesMutationRequest;
		}
	>['onSuccess'];
	useCopyFile: UseMutationOptions<
		CopyFileMutationResponse,
		unknown,
		CopyFilePathParams & {
			data?: CopyFileMutationRequest | undefined;
		}
	>['onSuccess'];
	useCreateFileVersion: UseMutationOptions<
		CreateFileVersionMutationResponse,
		unknown,
		CreateFileVersionPathParams & {
			data?: CreateFileVersionMutationRequest | undefined;
		}
	>['onSuccess'];
	useGetFolders: UseMutationOptions<
		GetFoldersQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useCreateFolder: UseMutationOptions<
		CreateFolderMutationResponse,
		unknown,
		{
			data: CreateFolderMutationRequest;
		}
	>['onSuccess'];
	useGenerateFolderArchive: UseMutationOptions<
		GenerateFolderArchiveQueryResponse,
		unknown,
		GenerateFolderArchivePathParams
	>['onSuccess'];
	useGetFolder: UseMutationOptions<
		GetFolderQueryResponse,
		unknown,
		GetFolderPathParams
	>['onSuccess'];
	useUpdateFolder: UseMutationOptions<
		UpdateFolderMutationResponse,
		unknown,
		UpdateFolderPathParams & {
			data?: UpdateFolderMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteFolder: UseMutationOptions<
		DeleteFolderMutationResponse,
		unknown,
		DeleteFolderPathParams
	>['onSuccess'];
	useCopyFolder: UseMutationOptions<
		CopyFolderMutationResponse,
		unknown,
		CopyFolderPathParams & {
			data?: CopyFolderMutationRequest | undefined;
		}
	>['onSuccess'];
	useUpdateFolders: UseMutationOptions<
		UpdateFoldersMutationResponse,
		unknown,
		{
			data: UpdateFoldersMutationRequest;
		}
	>['onSuccess'];
	useDeleteFolders: UseMutationOptions<
		DeleteFoldersMutationResponse,
		unknown,
		{
			data: DeleteFoldersMutationRequest;
		}
	>['onSuccess'];
	useViewStorageObject: UseMutationOptions<
		ViewStorageObjectQueryResponse,
		unknown,
		ViewStorageObjectPathParams
	>['onSuccess'];
	useGetStorageItems: UseMutationOptions<
		GetStorageItemsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetAllStorageItems: UseMutationOptions<
		GetAllStorageItemsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useReorderStorageItems: UseMutationOptions<
		ReorderStorageItemsMutationResponse,
		unknown,
		{
			data: ReorderStorageItemsMutationRequest;
		}
	>['onSuccess'];
	useGetTrashObjects: UseMutationOptions<
		GetTrashObjectsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetStorageObjectBySha256: UseMutationOptions<
		GetStorageObjectBySha256QueryResponse,
		unknown,
		GetStorageObjectBySha256PathParams
	>['onSuccess'];
	useGetTotalSize: UseMutationOptions<
		GetTotalSizeQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetStorageObjects: UseMutationOptions<
		GetStorageObjectsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetStorageObject: UseMutationOptions<
		GetStorageObjectQueryResponse,
		unknown,
		GetStorageObjectPathParams
	>['onSuccess'];
	useDeleteStorageObject: UseMutationOptions<
		DeleteStorageObjectMutationResponse,
		unknown,
		DeleteStorageObjectPathParams
	>['onSuccess'];
	useCreateChecklistItem: UseMutationOptions<
		CreateChecklistItemMutationResponse,
		unknown,
		CreateChecklistItemPathParams & {
			data?: CreateChecklistItemMutationRequest | undefined;
		}
	>['onSuccess'];
	useUpdateChecklistItem: UseMutationOptions<
		UpdateChecklistItemMutationResponse,
		unknown,
		UpdateChecklistItemPathParams & {
			data?: UpdateChecklistItemMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteChecklistItem: UseMutationOptions<
		DeleteChecklistItemMutationResponse,
		unknown,
		DeleteChecklistItemPathParams
	>['onSuccess'];
	useCreateTaskChecklist: UseMutationOptions<
		CreateTaskChecklistMutationResponse,
		unknown,
		CreateTaskChecklistPathParams & {
			data?: CreateTaskChecklistMutationRequest | undefined;
		}
	>['onSuccess'];
	useUpdateTaskChecklist: UseMutationOptions<
		UpdateTaskChecklistMutationResponse,
		unknown,
		UpdateTaskChecklistPathParams & {
			data?: UpdateTaskChecklistMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteTaskChecklist: UseMutationOptions<
		DeleteTaskChecklistMutationResponse,
		unknown,
		DeleteTaskChecklistPathParams
	>['onSuccess'];
	useGetTaskLabels: UseMutationOptions<
		GetTaskLabelsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useCreateTaskLabel: UseMutationOptions<
		CreateTaskLabelMutationResponse,
		unknown,
		{
			data: CreateTaskLabelMutationRequest;
		}
	>['onSuccess'];
	useUpdateTaskLabel: UseMutationOptions<
		UpdateTaskLabelMutationResponse,
		unknown,
		UpdateTaskLabelPathParams & {
			data?: UpdateTaskLabelMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteTaskLabel: UseMutationOptions<
		DeleteTaskLabelMutationResponse,
		unknown,
		DeleteTaskLabelPathParams
	>['onSuccess'];
	useGetWorkResources: UseMutationOptions<
		GetWorkResourcesQueryResponse,
		unknown,
		GetWorkResourcesPathParams
	>['onSuccess'];
	useCreateWorkResource: UseMutationOptions<
		CreateWorkResourceMutationResponse,
		unknown,
		CreateWorkResourcePathParams & {
			data?: CreateWorkResourceMutationRequest | undefined;
		}
	>['onSuccess'];
	useGetWorkResource: UseMutationOptions<
		GetWorkResourceQueryResponse,
		unknown,
		GetWorkResourcePathParams
	>['onSuccess'];
	useUpdateWorkResource: UseMutationOptions<
		UpdateWorkResourceMutationResponse,
		unknown,
		UpdateWorkResourcePathParams & {
			data?: UpdateWorkResourceMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteWorkResource: UseMutationOptions<
		DeleteWorkResourceMutationResponse,
		unknown,
		DeleteWorkResourcePathParams
	>['onSuccess'];
	useGetWorkSubcontractors: UseMutationOptions<
		GetWorkSubcontractorsQueryResponse,
		unknown,
		GetWorkSubcontractorsPathParams
	>['onSuccess'];
	useCreateWorkSubcontractor: UseMutationOptions<
		CreateWorkSubcontractorMutationResponse,
		unknown,
		CreateWorkSubcontractorPathParams & {
			data?: CreateWorkSubcontractorMutationRequest | undefined;
		}
	>['onSuccess'];
	useGetSubcontractorOnWork: UseMutationOptions<
		GetSubcontractorOnWorkQueryResponse,
		unknown,
		GetSubcontractorOnWorkPathParams
	>['onSuccess'];
	useUpdateWorkSubcontractor: UseMutationOptions<
		UpdateWorkSubcontractorMutationResponse,
		unknown,
		UpdateWorkSubcontractorPathParams & {
			data?: UpdateWorkSubcontractorMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteWorkSubcontractor: UseMutationOptions<
		DeleteWorkSubcontractorMutationResponse,
		unknown,
		DeleteWorkSubcontractorPathParams
	>['onSuccess'];
	useGetWorksOptions: UseMutationOptions<
		GetWorksOptionsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetWorks: UseMutationOptions<
		GetWorksQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useCreateWork: UseMutationOptions<
		CreateWorkMutationResponse,
		unknown,
		{
			data: CreateWorkMutationRequest;
		}
	>['onSuccess'];
	useGetWork: UseMutationOptions<
		GetWorkQueryResponse,
		unknown,
		GetWorkPathParams
	>['onSuccess'];
	useUpdateWork: UseMutationOptions<
		UpdateWorkMutationResponse,
		unknown,
		UpdateWorkPathParams & {
			data?: UpdateWorkMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteWork: UseMutationOptions<
		DeleteWorkMutationResponse,
		unknown,
		DeleteWorkPathParams
	>['onSuccess'];
	useGetComments: UseMutationOptions<
		GetCommentsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useCreateComment: UseMutationOptions<
		CreateCommentMutationResponse,
		unknown,
		{
			data: CreateCommentMutationRequest;
		}
	>['onSuccess'];
	useGetComment: UseMutationOptions<
		GetCommentQueryResponse,
		unknown,
		GetCommentPathParams
	>['onSuccess'];
	useUpdateComment: UseMutationOptions<
		UpdateCommentMutationResponse,
		unknown,
		UpdateCommentPathParams & {
			data?: UpdateCommentMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteComment: UseMutationOptions<
		DeleteCommentMutationResponse,
		unknown,
		DeleteCommentPathParams
	>['onSuccess'];
	useGetSettings: UseMutationOptions<
		GetSettingsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetSetting: UseMutationOptions<
		GetSettingQueryResponse,
		unknown,
		GetSettingPathParams
	>['onSuccess'];
	useSetSettingValue: UseMutationOptions<
		SetSettingValueMutationResponse,
		unknown,
		SetSettingValuePathParams & {
			data?: SetSettingValueMutationRequest | undefined;
		}
	>['onSuccess'];
	useGetUnitMeasuresOptions: UseMutationOptions<
		GetUnitMeasuresOptionsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetUnitMeasures: UseMutationOptions<
		GetUnitMeasuresQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useCreateUnitMeasure: UseMutationOptions<
		CreateUnitMeasureMutationResponse,
		unknown,
		{
			data: CreateUnitMeasureMutationRequest;
		}
	>['onSuccess'];
	useGetUnitMeasure: UseMutationOptions<
		GetUnitMeasureQueryResponse,
		unknown,
		GetUnitMeasurePathParams
	>['onSuccess'];
	useUpdateUnitMeasure: UseMutationOptions<
		UpdateUnitMeasureMutationResponse,
		unknown,
		UpdateUnitMeasurePathParams & {
			data?: UpdateUnitMeasureMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteUnitMeasure: UseMutationOptions<
		DeleteUnitMeasureMutationResponse,
		unknown,
		DeleteUnitMeasurePathParams
	>['onSuccess'];
	useGetUsersOptions: UseMutationOptions<
		GetUsersOptionsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetUsers: UseMutationOptions<
		GetUsersQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useCreateUser: UseMutationOptions<
		CreateUserMutationResponse,
		unknown,
		{
			data: CreateUserMutationRequest;
		}
	>['onSuccess'];
	useGetUser: UseMutationOptions<
		GetUserQueryResponse,
		unknown,
		GetUserPathParams
	>['onSuccess'];
	useUpdateUser: UseMutationOptions<
		UpdateUserMutationResponse,
		unknown,
		UpdateUserPathParams & {
			data?: UpdateUserMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteUser: UseMutationOptions<
		DeleteUserMutationResponse,
		unknown,
		DeleteUserPathParams
	>['onSuccess'];
	useChangePassword: UseMutationOptions<
		ChangePasswordMutationResponse,
		unknown,
		ChangePasswordPathParams & {
			data?: ChangePasswordMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeletePassword: UseMutationOptions<
		DeletePasswordMutationResponse,
		unknown,
		DeletePasswordPathParams
	>['onSuccess'];
	useGetCompanyLegalEntityOptions: UseMutationOptions<
		GetCompanyLegalEntityOptionsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetCompanyLegalEntities: UseMutationOptions<
		GetCompanyLegalEntitiesQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useCreateCompanyLegalEntity: UseMutationOptions<
		CreateCompanyLegalEntityMutationResponse,
		unknown,
		{
			data: CreateCompanyLegalEntityMutationRequest;
		}
	>['onSuccess'];
	useGetCompanyLegalEntity: UseMutationOptions<
		GetCompanyLegalEntityQueryResponse,
		unknown,
		GetCompanyLegalEntityPathParams
	>['onSuccess'];
	useUpdateCompanyLegalEntity: UseMutationOptions<
		UpdateCompanyLegalEntityMutationResponse,
		unknown,
		UpdateCompanyLegalEntityPathParams & {
			data?: UpdateCompanyLegalEntityMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteCompanyLegalEntity: UseMutationOptions<
		DeleteCompanyLegalEntityMutationResponse,
		unknown,
		DeleteCompanyLegalEntityPathParams
	>['onSuccess'];
	useGetPlanPaymentsOptions: UseMutationOptions<
		GetPlanPaymentsOptionsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetPlanPayments: UseMutationOptions<
		GetPlanPaymentsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useCreatePlanPayment: UseMutationOptions<
		CreatePlanPaymentMutationResponse,
		unknown,
		{
			data: CreatePlanPaymentMutationRequest;
		}
	>['onSuccess'];
	useGetPlanPayment: UseMutationOptions<
		GetPlanPaymentQueryResponse,
		unknown,
		GetPlanPaymentPathParams
	>['onSuccess'];
	useUpdatePlanPayment: UseMutationOptions<
		UpdatePlanPaymentMutationResponse,
		unknown,
		UpdatePlanPaymentPathParams & {
			data?: UpdatePlanPaymentMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeletePlanPayment: UseMutationOptions<
		DeletePlanPaymentMutationResponse,
		unknown,
		DeletePlanPaymentPathParams
	>['onSuccess'];
	useCreatePlanPayments: UseMutationOptions<
		CreatePlanPaymentsMutationResponse,
		unknown,
		{
			data: CreatePlanPaymentsMutationRequest;
		}
	>['onSuccess'];
	useSplitPlanPayment: UseMutationOptions<
		SplitPlanPaymentMutationResponse,
		unknown,
		SplitPlanPaymentPathParams & {
			data?: SplitPlanPaymentMutationRequest | undefined;
		}
	>['onSuccess'];
	useGetCashFlows: UseMutationOptions<
		GetCashFlowsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useCreateCashFlow: UseMutationOptions<
		CreateCashFlowMutationResponse,
		unknown,
		{
			data: CreateCashFlowMutationRequest;
		}
	>['onSuccess'];
	useGetCashFlow: UseMutationOptions<
		GetCashFlowQueryResponse,
		unknown,
		GetCashFlowPathParams
	>['onSuccess'];
	useUpdateCashFlow: UseMutationOptions<
		UpdateCashFlowMutationResponse,
		unknown,
		UpdateCashFlowPathParams & {
			data?: UpdateCashFlowMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteCashFlow: UseMutationOptions<
		DeleteCashFlowMutationResponse,
		unknown,
		DeleteCashFlowPathParams
	>['onSuccess'];
	useUpdateCashFlows: UseMutationOptions<
		UpdateCashFlowsMutationResponse,
		unknown,
		{
			data: UpdateCashFlowsMutationRequest;
		}
	>['onSuccess'];
	useGetTransactionsOptions: UseMutationOptions<
		GetTransactionsOptionsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetTransactions: UseMutationOptions<
		GetTransactionsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useCreateTransaction: UseMutationOptions<
		CreateTransactionMutationResponse,
		unknown,
		{
			data: CreateTransactionMutationRequest;
		}
	>['onSuccess'];
	useGetTransaction: UseMutationOptions<
		GetTransactionQueryResponse,
		unknown,
		GetTransactionPathParams
	>['onSuccess'];
	useUpdateTransaction: UseMutationOptions<
		UpdateTransactionMutationResponse,
		unknown,
		UpdateTransactionPathParams & {
			data?: UpdateTransactionMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteTransaction: UseMutationOptions<
		DeleteTransactionMutationResponse,
		unknown,
		DeleteTransactionPathParams
	>['onSuccess'];
	useGetFinancialAccountsOptions: UseMutationOptions<
		GetFinancialAccountsOptionsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetFinancialAccounts: UseMutationOptions<
		GetFinancialAccountsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useCreateFinancialAccount: UseMutationOptions<
		CreateFinancialAccountMutationResponse,
		unknown,
		{
			data: CreateFinancialAccountMutationRequest;
		}
	>['onSuccess'];
	useGetFinancialAccount: UseMutationOptions<
		GetFinancialAccountQueryResponse,
		unknown,
		GetFinancialAccountPathParams
	>['onSuccess'];
	useUpdateFinancialAccount: UseMutationOptions<
		UpdateFinancialAccountMutationResponse,
		unknown,
		UpdateFinancialAccountPathParams & {
			data?: UpdateFinancialAccountMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteFinancialAccount: UseMutationOptions<
		DeleteFinancialAccountMutationResponse,
		unknown,
		DeleteFinancialAccountPathParams
	>['onSuccess'];
	useGetFinancialArticlesOptions: UseMutationOptions<
		GetFinancialArticlesOptionsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetFinancialArticles: UseMutationOptions<
		GetFinancialArticlesQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useCreateFinancialArticle: UseMutationOptions<
		CreateFinancialArticleMutationResponse,
		unknown,
		{
			data: CreateFinancialArticleMutationRequest;
		}
	>['onSuccess'];
	useGetFinancialArticle: UseMutationOptions<
		GetFinancialArticleQueryResponse,
		unknown,
		GetFinancialArticlePathParams
	>['onSuccess'];
	useUpdateFinancialArticle: UseMutationOptions<
		UpdateFinancialArticleMutationResponse,
		unknown,
		UpdateFinancialArticlePathParams & {
			data?: UpdateFinancialArticleMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteFinancialArticle: UseMutationOptions<
		DeleteFinancialArticleMutationResponse,
		unknown,
		DeleteFinancialArticlePathParams
	>['onSuccess'];
	useReorderFinancialArticles: UseMutationOptions<
		ReorderFinancialArticlesMutationResponse,
		unknown,
		{
			data: ReorderFinancialArticlesMutationRequest;
		}
	>['onSuccess'];
	useGetPaymentStagesOptions: UseMutationOptions<
		GetPaymentStagesOptionsQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useGetPaymentStages: UseMutationOptions<
		GetPaymentStagesQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useCreatePaymentStage: UseMutationOptions<
		CreatePaymentStageMutationResponse,
		unknown,
		{
			data: CreatePaymentStageMutationRequest;
		}
	>['onSuccess'];
	useGetPaymentStage: UseMutationOptions<
		GetPaymentStageQueryResponse,
		unknown,
		GetPaymentStagePathParams
	>['onSuccess'];
	useUpdatePaymentStage: UseMutationOptions<
		UpdatePaymentStageMutationResponse,
		unknown,
		UpdatePaymentStagePathParams & {
			data?: UpdatePaymentStageMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeletePaymentStage: UseMutationOptions<
		DeletePaymentStageMutationResponse,
		unknown,
		DeletePaymentStagePathParams
	>['onSuccess'];
	useCreatePaymentStages: UseMutationOptions<
		CreatePaymentStagesMutationResponse,
		unknown,
		{
			data: CreatePaymentStagesMutationRequest;
		}
	>['onSuccess'];
	useGetServices: UseMutationOptions<
		GetServicesQueryResponse,
		unknown,
		void
	>['onSuccess'];
	useCreateService: UseMutationOptions<
		CreateServiceMutationResponse,
		unknown,
		{
			data: CreateServiceMutationRequest;
		}
	>['onSuccess'];
	useGetService: UseMutationOptions<
		GetServiceQueryResponse,
		unknown,
		GetServicePathParams
	>['onSuccess'];
	useUpdateService: UseMutationOptions<
		UpdateServiceMutationResponse,
		unknown,
		UpdateServicePathParams & {
			data?: UpdateServiceMutationRequest | undefined;
		}
	>['onSuccess'];
	useDeleteService: UseMutationOptions<
		DeleteServiceMutationResponse,
		unknown,
		DeleteServicePathParams
	>['onSuccess'];
};
