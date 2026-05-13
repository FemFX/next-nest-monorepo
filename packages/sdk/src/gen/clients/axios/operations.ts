export const operations = {
	health: {
		path: '/api/health',
		method: 'get',
	},
	signIn: {
		path: '/api/auth/sign-in',
		method: 'post',
	},
	signOut: {
		path: '/api/auth/sign-out',
		method: 'post',
	},
	oAuthAuthorize: {
		path: '/api/oauth/:provider/authorize',
		method: 'get',
	},
	oAuthCallback: {
		path: '/api/oauth/:provider/callback',
		method: 'get',
	},
	getOAuthAccounts: {
		path: '/api/oauth/accounts',
		method: 'get',
	},
	linkOAuthAccount: {
		path: '/api/oauth/accounts/:provider',
		method: 'get',
	},
	linkOAuthAccountCallback: {
		path: '/api/oauth/accounts/:provider/callback',
		method: 'get',
	},
	unlinkOAuthAccount: {
		path: '/api/oauth/accounts/:providerId/:providerUserId',
		method: 'delete',
	},
	getSessions: {
		path: '/api/sessions',
		method: 'get',
	},
	getCurrentSession: {
		path: '/api/sessions/current',
		method: 'get',
	},
	revokeSession: {
		path: '/api/sessions/:id/revoke',
		method: 'post',
	},
	revokeAllSessions: {
		path: '/api/sessions/revoke-all',
		method: 'post',
	},
	getNotifications: {
		path: '/api/notifications',
		method: 'get',
	},
	hasUnreadNotifications: {
		path: '/api/notifications/has-unread',
		method: 'get',
	},
	getNotification: {
		path: '/api/notifications/:id',
		method: 'get',
	},
	updateNotification: {
		path: '/api/notifications/:id',
		method: 'patch',
	},
	deleteNotification: {
		path: '/api/notifications/:id',
		method: 'delete',
	},
	archiveAllNotifications: {
		path: '/api/notifications/archive-all',
		method: 'post',
	},
	getTasksOptions: {
		path: '/api/tasks/options',
		method: 'get',
	},
	getTasks: {
		path: '/api/tasks',
		method: 'get',
	},
	createTask: {
		path: '/api/tasks',
		method: 'post',
	},
	getTasksStats: {
		path: '/api/tasks/stats',
		method: 'get',
	},
	getTask: {
		path: '/api/tasks/:id',
		method: 'get',
	},
	updateTask: {
		path: '/api/tasks/:id',
		method: 'patch',
	},
	delegateTask: {
		path: '/api/tasks/:id',
		method: 'post',
	},
	deleteTask: {
		path: '/api/tasks/:id',
		method: 'delete',
	},
	getTaskTitle: {
		path: '/api/tasks/:id/title',
		method: 'get',
	},
	reorderTasks: {
		path: '/api/tasks/reorder',
		method: 'patch',
	},
	createTaskFromComment: {
		path: '/api/tasks/from-comment/:commentId',
		method: 'post',
	},
	updateTasks: {
		path: '/api/tasks/bulk/update',
		method: 'patch',
	},
	rejectTask: {
		path: '/api/tasks/:id/reject',
		method: 'post',
	},
	getLabelsOnTask: {
		path: '/api/tasks/tasks/:taskId/labels',
		method: 'get',
	},
	setLabelsOnTask: {
		path: '/api/tasks/tasks/:taskId/labels',
		method: 'put',
	},
	deleteLabelOnTask: {
		path: '/api/tasks/:taskId/labels/:labelId',
		method: 'delete',
	},
	deleteTasks: {
		path: '/api/tasks/bulk',
		method: 'delete',
	},
	getTaskMembers: {
		path: '/api/tasks/:taskId/members',
		method: 'get',
	},
	createTaskMember: {
		path: '/api/tasks/:taskId/members',
		method: 'post',
	},
	updateTaskMember: {
		path: '/api/tasks/:taskId/members/:userId',
		method: 'patch',
	},
	deleteTaskMember: {
		path: '/api/tasks/:taskId/members/:userId',
		method: 'delete',
	},
	updateTaskMembers: {
		path: '/api/tasks/members/bulk',
		method: 'patch',
	},
	getTaskEntities: {
		path: '/api/tasks/:id/relations',
		method: 'get',
	},
	createTasksEntity: {
		path: '/api/task-relations/bulk',
		method: 'post',
	},
	createTaskEntity: {
		path: '/api/tasks/:taskId/relations/:entityType/:entityId',
		method: 'post',
	},
	deleteTaskEntity: {
		path: '/api/tasks/:taskId/relations/:entityType/:entityId',
		method: 'delete',
	},
	reorderTaskEntities: {
		path: '/api/task-relations/:entityType/:entityId/reorder',
		method: 'post',
	},
	sendNotification: {
		path: '/api/pusher/notifications/send',
		method: 'post',
	},
	sendPush: {
		path: '/api/telegram-notifications/push',
		method: 'post',
	},
	getProjectOptions: {
		path: '/api/projects/options',
		method: 'get',
	},
	getProjects: {
		path: '/api/projects',
		method: 'get',
	},
	createProject: {
		path: '/api/projects',
		method: 'post',
	},
	getProject: {
		path: '/api/projects/:id',
		method: 'get',
	},
	updateProject: {
		path: '/api/projects/:id',
		method: 'patch',
	},
	deleteProject: {
		path: '/api/projects/:id',
		method: 'delete',
	},
	getProjectTitle: {
		path: '/api/projects/:id/title',
		method: 'get',
	},
	getProjectAdditionalEvents: {
		path: '/api/projects/:id/additional-events',
		method: 'get',
	},
	getProjectFolderId: {
		path: '/api/projects/:id/folderId',
		method: 'get',
	},
	getProjectFinances: {
		path: '/api/projects/:id/finances',
		method: 'get',
	},
	getTopProjectByIncome: {
		path: '/api/projects/finances/top-by-income',
		method: 'get',
	},
	getTopProjectByOutcome: {
		path: '/api/projects/finances/top-by-outcome',
		method: 'get',
	},
	synchronizeUnitPricesByProject: {
		path: '/api/projects/:id/synchronize-unit-price',
		method: 'post',
	},
	getProjectInProgressCriteria: {
		path: '/api/projects/:id/in-progress-criteria',
		method: 'get',
	},
	reorderProjects: {
		path: '/api/projects/reorder',
		method: 'post',
	},
	generateProjectContract: {
		path: '/api/projects/:id/documents/generate',
		method: 'post',
	},
	getLabelsOnProject: {
		path: '/api/projects/:projectId/labels',
		method: 'get',
	},
	setLabelsOnProject: {
		path: '/api/projects/:projectId/labels',
		method: 'put',
	},
	deleteLabelOnProject: {
		path: '/api/projects/:projectId/labels/:labelId',
		method: 'delete',
	},
	getGanttData: {
		path: '/api/projects/:id/gantt',
		method: 'get',
	},
	updateGanttWork: {
		path: '/api/gantt-works/:id',
		method: 'patch',
	},
	createGanttLink: {
		path: '/api/gantt-links',
		method: 'post',
	},
	deleteGanttLink: {
		path: '/api/gantt-links/:source/:target',
		method: 'delete',
	},
	getProjectMedia: {
		path: '/api/project-media-files',
		method: 'get',
	},
	getProjectMediaFile: {
		path: '/api/project-media-files/:entityType/:entityId/file/:fileId',
		method: 'get',
	},
	createProjectMedia: {
		path: '/api/project-media-files/:entityType/:entityId',
		method: 'post',
	},
	createProjectMediaBulk: {
		path: '/api/project-media-files/bulk',
		method: 'post',
	},
	createProjectMediaFromFile: {
		path: '/api/project-media-files/fromFile/:fileId/create',
		method: 'post',
	},
	createManyProjectMediaFromFile: {
		path: '/api/project-media-files/fromFile-bulk',
		method: 'post',
	},
	updateProjectMedia: {
		path: '/api/project-media-files/:id',
		method: 'patch',
	},
	deleteProjectMedia: {
		path: '/api/project-media-files/:id',
		method: 'delete',
	},
	getProjectReportOptions: {
		path: '/api/project-reports/options',
		method: 'get',
	},
	getProjectReports: {
		path: '/api/project-reports',
		method: 'get',
	},
	getProjectReport: {
		path: '/api/project-reports/:id',
		method: 'get',
	},
	updateProjectReport: {
		path: '/api/project-reports/:id',
		method: 'patch',
	},
	deleteProjectReport: {
		path: '/api/project-reports/:id',
		method: 'delete',
	},
	createProjectReport: {
		path: '/api/projects/:projectId/reports',
		method: 'post',
	},
	getProjectStageOptions: {
		path: '/api/project-stages/options',
		method: 'get',
	},
	getProjectStages: {
		path: '/api/projects/:projectId/stages',
		method: 'get',
	},
	getProjectStage: {
		path: '/api/project-stages/:id',
		method: 'get',
	},
	updateProjectStage: {
		path: '/api/project-stages/:id',
		method: 'patch',
	},
	deleteProjectStage: {
		path: '/api/project-stages/:id',
		method: 'delete',
	},
	createProjectStage: {
		path: '/api/project/:projectId/stages',
		method: 'post',
	},
	reorderProjectStages: {
		path: '/api/project-stages/reorder',
		method: 'patch',
	},
	getProjectWorkOptions: {
		path: '/api/project-works/options',
		method: 'get',
	},
	getProjectWorks: {
		path: '/api/project-works',
		method: 'get',
	},
	getProjectWork: {
		path: '/api/project-works/:id',
		method: 'get',
	},
	updateProjectWork: {
		path: '/api/project-works/:id',
		method: 'patch',
	},
	deleteProjectWork: {
		path: '/api/project-works/:id',
		method: 'delete',
	},
	createProjectWork: {
		path: '/api/project-stages/:stageId/works',
		method: 'post',
	},
	swapProjectWork: {
		path: '/api/project-stages/:stageId/works/:id/swap',
		method: 'post',
	},
	reorderProjectWorks: {
		path: '/api/project-works/reorder/bulk',
		method: 'patch',
	},
	deleteProjectWorkDependency: {
		path: '/api/project-works/:id/unlink',
		method: 'delete',
	},
	getProjectResources: {
		path: '/api/project-resources',
		method: 'get',
	},
	getProjectResource: {
		path: '/api/project-resources/:id',
		method: 'get',
	},
	updateProjectResource: {
		path: '/api/project-resources/:id',
		method: 'patch',
	},
	deleteProjectResource: {
		path: '/api/project-resources/:id',
		method: 'delete',
	},
	createProjectResource: {
		path: '/api/project-works/:workId/resources',
		method: 'post',
	},
	getProjectDocumentationFiles: {
		path: '/api/projects/:projectId/project-documentation',
		method: 'get',
	},
	createProjectDocumentationFile: {
		path: '/api/projects/:projectId/project-documentation',
		method: 'post',
	},
	updateProjectDocumentationFile: {
		path: '/api/project-documentation/:id',
		method: 'patch',
	},
	deleteProjectDocumentationFile: {
		path: '/api/project-documentation/:id',
		method: 'delete',
	},
	getConfigurationDocumentTemplates: {
		path: '/api/document-templates',
		method: 'get',
	},
	createConfigurationDocumentTemplate: {
		path: '/api/document-templates',
		method: 'post',
	},
	getConfigurationDocumentTemplate: {
		path: '/api/document-templates/:id',
		method: 'get',
	},
	updateConfigurationDocumentTemplate: {
		path: '/api/document-templates/:id',
		method: 'patch',
	},
	deleteConfigurationDocumentTemplate: {
		path: '/api/document-templates/:id',
		method: 'delete',
	},
	getProjectAgreementsOptions: {
		path: '/api/projects/additional-agreements/options',
		method: 'get',
	},
	getProjectAgreements: {
		path: '/api/projects/:projectId/additional-agreements',
		method: 'get',
	},
	createProjectAgreement: {
		path: '/api/projects/:projectId/additional-agreements',
		method: 'post',
	},
	getProjectAgreement: {
		path: '/api/project-additional-agreements/:id',
		method: 'get',
	},
	updateProjectAgreement: {
		path: '/api/project-additional-agreements/:id',
		method: 'patch',
	},
	deleteProjectAgreement: {
		path: '/api/project-additional-agreements/:id',
		method: 'delete',
	},
	generateProjectAgreementDocument: {
		path: '/api/projects-additional-agreements/:id/documents/generate',
		method: 'post',
	},
	getProjectSpecificationLineOptions: {
		path: '/api/project-specification-lines/options',
		method: 'get',
	},
	getProjectSpecificationLines: {
		path: '/api/projects/:projectId/specification-lines',
		method: 'get',
	},
	createProjectSpecificationLine: {
		path: '/api/projects/:projectId/specification-lines',
		method: 'post',
	},
	getProjectSpecificationLine: {
		path: '/api/projects/:projectId/specification-lines/:id',
		method: 'get',
	},
	createProjectSpecificationLines: {
		path: '/api/projects/:projectId/specification-lines/bulk',
		method: 'post',
	},
	handleProjectSpecificationLines: {
		path: '/api/projects/:projectId/specification-lines/bulk',
		method: 'patch',
	},
	reorderProjectSpecificationLines: {
		path: '/api/projects/:projectId/specification-lines/reorder',
		method: 'patch',
	},
	importSpecification: {
		path: '/api/projects/:projectId/specification-lines/import',
		method: 'post',
	},
	exportSpecification: {
		path: '/api/projects/:projectId/specification-lines/export',
		method: 'post',
	},
	updateProjectSpecificationLine: {
		path: '/api/project-specification-lines/:id',
		method: 'patch',
	},
	deleteProjectSpecificationLine: {
		path: '/api/project-specification-lines/:id',
		method: 'delete',
	},
	getProjectAgreementOnSpecificationLines: {
		path: '/api/project-agreements/:agreementId/specification-lines',
		method: 'get',
	},
	createProjectAgreementOnSpecificationLine: {
		path: '/api/project-agreements/:agreementId/specification-lines',
		method: 'post',
	},
	getProjectAgreementOnSpecificationLine: {
		path: '/api/project-agreements/:agreementId/specification-lines/:lineId',
		method: 'get',
	},
	updateProjectAgreementOnSpecificationLine: {
		path: '/api/project-agreements/:agreementId/specification-lines/:lineId',
		method: 'patch',
	},
	deleteProjectAgreementOnSpecificationLine: {
		path: '/api/project-agreements/:agreementId/specification-lines/:lineId',
		method: 'delete',
	},
	getProjectSpecificationSections: {
		path: '/api/projects/:projectId/specification-sections',
		method: 'get',
	},
	createProjectSpecificationSection: {
		path: '/api/projects/:projectId/specification-sections',
		method: 'post',
	},
	createProjectSpecificationSections: {
		path: '/api/projects/:projectId/specification-sections/bulk',
		method: 'post',
	},
	handleProjectSpecificationSections: {
		path: '/api/projects/:projectId/specification-sections/bulk',
		method: 'patch',
	},
	reorderProjectSpecificationSections: {
		path: '/api/projects/:projectId/specification-sections/reorder',
		method: 'patch',
	},
	updateProjectSpecificationSection: {
		path: '/api/project-specification-sections/:id',
		method: 'patch',
	},
	deleteProjectSpecificationSection: {
		path: '/api/project-specification-sections/:id',
		method: 'delete',
	},
	getArchitecturalProjectOptions: {
		path: '/api/architectural-projects/options',
		method: 'get',
	},
	getArchitecturalProjects: {
		path: '/api/architectural-projects',
		method: 'get',
	},
	createArchitecturalProject: {
		path: '/api/architectural-projects',
		method: 'post',
	},
	getArchitecturalProject: {
		path: '/api/architectural-projects/:id',
		method: 'get',
	},
	updateArchitecturalProject: {
		path: '/api/architectural-projects/:id',
		method: 'patch',
	},
	deleteArchitecturalProject: {
		path: '/api/architectural-projects/:id',
		method: 'delete',
	},
	reorderArchitecturalProjects: {
		path: '/api/architectural-projects/reorder',
		method: 'post',
	},
	unlinkArchitecturalProject: {
		path: '/api/architectural-projects/:id/unlink',
		method: 'patch',
	},
	linkArchitecturalProject: {
		path: '/api/architectural-projects/:id/link',
		method: 'patch',
	},
	getLabelsOnArchitecturalProject: {
		path: '/api/architectural-projects/:projectId/labels',
		method: 'get',
	},
	setLabelsOnArchitecturalProject: {
		path: '/api/architectural-projects/:projectId/labels',
		method: 'put',
	},
	generateArchitecturalProjectContract: {
		path: '/api/architectural-projects/:id/documents/generate',
		method: 'post',
	},
	deleteLabelOnArchitecturalProject: {
		path: '/api/architectural-projects/:projectId/labels/:labelId',
		method: 'delete',
	},
	getArchitecturalProjectMembers: {
		path: '/api/architectural-projects/:projectId/members',
		method: 'get',
	},
	createArchitecturalProjectMember: {
		path: '/api/architectural-projects/:projectId/members',
		method: 'post',
	},
	getArchitecturalProjectMember: {
		path: '/api/architectural-projects/:projectId/members/:userId',
		method: 'get',
	},
	updateArchitecturalProjectMember: {
		path: '/api/architectural-projects/:projectId/members/:userId',
		method: 'patch',
	},
	deleteArchitecturalProjectMember: {
		path: '/api/architectural-projects/:projectId/members/:userId',
		method: 'delete',
	},
	downloadAttachmentsAsZip: {
		path: '/api/attachments/download-zip',
		method: 'get',
	},
	getAttachments: {
		path: '/api/attachments',
		method: 'get',
	},
	createAttachment: {
		path: '/api/attachments',
		method: 'post',
	},
	getAttachment: {
		path: '/api/attachments/:id',
		method: 'get',
	},
	updateAttachment: {
		path: '/api/attachments/:id',
		method: 'patch',
	},
	deleteAttachment: {
		path: '/api/attachments/:id',
		method: 'delete',
	},
	createAttachments: {
		path: '/api/attachments/bulk',
		method: 'post',
	},
	getAuditTrails: {
		path: '/api/audit-trails/audit-trails',
		method: 'get',
	},
	getSupplyOrderItems: {
		path: '/api/supply-orders/:id/items',
		method: 'get',
	},
	createSupplyOrderItem: {
		path: '/api/supply-orders/:id/items',
		method: 'post',
	},
	getSupplyOrderItem: {
		path: '/api/supply-order-items/:id',
		method: 'get',
	},
	updateSupplyOrderItem: {
		path: '/api/supply-order-items/:id',
		method: 'patch',
	},
	deleteSupplyOrderItem: {
		path: '/api/supply-order-items/:id',
		method: 'delete',
	},
	getSupplyOrdersOptions: {
		path: '/api/supply-orders/options',
		method: 'get',
	},
	getSupplyOrders: {
		path: '/api/supply-orders',
		method: 'get',
	},
	createSupplyOrder: {
		path: '/api/supply-orders',
		method: 'post',
	},
	getSupplyOrderDeliveriesCount: {
		path: '/api/supply-orders/deliveries',
		method: 'get',
	},
	getSupplyOrderDeliveryEvents: {
		path: '/api/supply-orders/events',
		method: 'get',
	},
	getSupplyOrder: {
		path: '/api/supply-orders/:id',
		method: 'get',
	},
	updateSupplyOrder: {
		path: '/api/supply-orders/:id',
		method: 'patch',
	},
	deleteSupplyOrder: {
		path: '/api/supply-orders/:id',
		method: 'delete',
	},
	getSupplyRequestsOptions: {
		path: '/api/supply-requests/options',
		method: 'get',
	},
	getSupplyRequests: {
		path: '/api/supply-requests',
		method: 'get',
	},
	createSupplyRequest: {
		path: '/api/supply-requests',
		method: 'post',
	},
	getSupplyRequest: {
		path: '/api/supply-requests/:id',
		method: 'get',
	},
	updateSupplyRequest: {
		path: '/api/supply-requests/:id',
		method: 'patch',
	},
	deleteSupplyRequest: {
		path: '/api/supply-requests/:id',
		method: 'delete',
	},
	getWorkActItems: {
		path: '/api/work-acts/:id/items',
		method: 'get',
	},
	createWorkActItem: {
		path: '/api/work-acts/:id/items',
		method: 'post',
	},
	getWorkActItem: {
		path: '/api/work-act-items/:id',
		method: 'get',
	},
	updateWorkActItem: {
		path: '/api/work-act-items/:id',
		method: 'patch',
	},
	deleteWorkActItem: {
		path: '/api/work-act-items/:id',
		method: 'delete',
	},
	getWorkActsOptions: {
		path: '/api/work-acts/options',
		method: 'get',
	},
	getWorkActs: {
		path: '/api/work-acts',
		method: 'get',
	},
	createWorkAct: {
		path: '/api/work-acts',
		method: 'post',
	},
	getWorkAct: {
		path: '/api/work-acts/:id',
		method: 'get',
	},
	updateWorkAct: {
		path: '/api/work-acts/:id',
		method: 'patch',
	},
	deleteWorkAct: {
		path: '/api/work-acts/:id',
		method: 'delete',
	},
	getContactsOptions: {
		path: '/api/contacts/options',
		method: 'get',
	},
	getContacts: {
		path: '/api/contacts',
		method: 'get',
	},
	createContact: {
		path: '/api/contacts',
		method: 'post',
	},
	getContact: {
		path: '/api/contacts/:id',
		method: 'get',
	},
	updateContact: {
		path: '/api/contacts/:id',
		method: 'patch',
	},
	deleteContact: {
		path: '/api/contacts/:id',
		method: 'delete',
	},
	getContactSocialNetworks: {
		path: '/api/contacts/:id/social-networks',
		method: 'get',
	},
	createContactSocialNetwork: {
		path: '/api/contacts/:id/social-networks',
		method: 'post',
	},
	getContactSocialNetwork: {
		path: '/api/contact-social-networks/:id',
		method: 'get',
	},
	updateContactSocialNetwork: {
		path: '/api/contact-social-networks/:id',
		method: 'patch',
	},
	deleteContactSocialNetwork: {
		path: '/api/contact-social-networks/:id',
		method: 'delete',
	},
	getCounterpartyOptions: {
		path: '/api/counterparties/options',
		method: 'get',
	},
	getCounterparties: {
		path: '/api/counterparties',
		method: 'get',
	},
	createCounterparty: {
		path: '/api/counterparties',
		method: 'post',
	},
	getCounterparty: {
		path: '/api/counterparties/:id',
		method: 'get',
	},
	updateCounterparty: {
		path: '/api/counterparties/:id',
		method: 'patch',
	},
	deleteCounterparty: {
		path: '/api/counterparties/:id',
		method: 'delete',
	},
	getCounterpartyContacts: {
		path: '/api/counterparties/:counterpartyId/contacts',
		method: 'get',
	},
	createCounterpartyContact: {
		path: '/api/counterparties/:counterpartyId/contacts',
		method: 'post',
	},
	getCounterpartyContact: {
		path: '/api/counterparties/:counterpartyId/contacts/:contactId',
		method: 'get',
	},
	updateCounterpartyContact: {
		path: '/api/counterparties/:counterpartyId/contacts/:contactId',
		method: 'patch',
	},
	deleteCounterpartyContact: {
		path: '/api/counterparties/:counterpartyId/contacts/:contactId',
		method: 'delete',
	},
	getCashFlowReport: {
		path: '/api/finances/cash-flows',
		method: 'get',
	},
	getPnLReport: {
		path: '/api/finances/pnl-report',
		method: 'get',
	},
	getPnLReportByProject: {
		path: '/api/finances/pnl-report/:projectId',
		method: 'get',
	},
	getIncomes: {
		path: '/api/finances/incomes',
		method: 'get',
	},
	getOutcomes: {
		path: '/api/finances/outcomes',
		method: 'get',
	},
	getBalance: {
		path: '/api/finances/balance',
		method: 'get',
	},
	getProjectLabels: {
		path: '/api/project-labels',
		method: 'get',
	},
	createProjectLabel: {
		path: '/api/project-labels',
		method: 'post',
	},
	updateProjectLabel: {
		path: '/api/project-labels/:id',
		method: 'patch',
	},
	deleteProjectLabel: {
		path: '/api/project-labels/:id',
		method: 'delete',
	},
	getProjectStageChecklistItems: {
		path: '/api/project-stages/:stageId/checklist-items',
		method: 'get',
	},
	createProjectStageChecklistItem: {
		path: '/api/project-stages/:stageId/checklist-items',
		method: 'post',
	},
	updateProjectStageChecklistItem: {
		path: '/api/project-stage-checklist-items/:id',
		method: 'patch',
	},
	deleteProjectStageChecklistItem: {
		path: '/api/project-stage-checklist-items/:id',
		method: 'delete',
	},
	reorderProjectStageChecklists: {
		path: '/api/project-stage-checklist-items/reorder/bulk',
		method: 'patch',
	},
	getProjectContacts: {
		path: '/api/projects/:projectId/contacts',
		method: 'get',
	},
	createProjectContacts: {
		path: '/api/projects/:projectId/contacts',
		method: 'post',
	},
	getProjectContact: {
		path: '/api/projects/:projectId/contacts/:contactId',
		method: 'get',
	},
	updateProjectContact: {
		path: '/api/projects/:projectId/contacts/:contactId',
		method: 'patch',
	},
	deleteProjectContact: {
		path: '/api/projects/:projectId/contacts/:contactId',
		method: 'delete',
	},
	getProjectMembers: {
		path: '/api/projects/:projectId/members',
		method: 'get',
	},
	createProjectMember: {
		path: '/api/projects/:projectId/members',
		method: 'post',
	},
	getProjectMember: {
		path: '/api/projects/:projectId/members/:userId',
		method: 'get',
	},
	deleteProjectMember: {
		path: '/api/projects/:projectId/members/:userId',
		method: 'delete',
	},
	getProjectWorkChecklistItems: {
		path: '/api/project-works/:workId/checklist-items',
		method: 'get',
	},
	createProjectWorkChecklistItem: {
		path: '/api/project-works/:workId/checklist-items',
		method: 'post',
	},
	updateProjectWorkChecklistItem: {
		path: '/api/project-work-checklist-items/:id',
		method: 'patch',
	},
	deleteProjectWorkChecklistItem: {
		path: '/api/project-work-checklist-items/:id',
		method: 'delete',
	},
	reorderProjectWorkChecklists: {
		path: '/api/project-work-checklist-items/reorder/bulk',
		method: 'patch',
	},
	getProjectIssues: {
		path: '/api/project-issues',
		method: 'get',
	},
	getProjectIssue: {
		path: '/api/project-issues/:id',
		method: 'get',
	},
	updateProjectIssue: {
		path: '/api/project-issues/:id',
		method: 'patch',
	},
	deleteProjectIssue: {
		path: '/api/project-issues/:id',
		method: 'delete',
	},
	createProjectIssue: {
		path: '/api/project-works/:workId/issues',
		method: 'post',
	},
	getResourceSuppliers: {
		path: '/api/resources/:resourceId/suppliers',
		method: 'get',
	},
	createResourceSupplier: {
		path: '/api/resources/:resourceId/suppliers',
		method: 'post',
	},
	getResourceSupplier: {
		path: '/api/resources/:resourceId/suppliers/:supplierId',
		method: 'get',
	},
	updateResourceSupplier: {
		path: '/api/resources/:resourceId/suppliers/:supplierId',
		method: 'patch',
	},
	deleteResourceSupplier: {
		path: '/api/resources/:resourceId/suppliers/:supplierId',
		method: 'delete',
	},
	getResourcesOptions: {
		path: '/api/resources/options',
		method: 'get',
	},
	getResources: {
		path: '/api/resources',
		method: 'get',
	},
	createResource: {
		path: '/api/resources',
		method: 'post',
	},
	getResource: {
		path: '/api/resources/:id',
		method: 'get',
	},
	updateResource: {
		path: '/api/resources/:id',
		method: 'patch',
	},
	deleteResource: {
		path: '/api/resources/:id',
		method: 'delete',
	},
	getStageWorks: {
		path: '/api/stages/:stageId/works',
		method: 'get',
	},
	createStageWork: {
		path: '/api/stages/:stageId/works',
		method: 'post',
	},
	getStageWork: {
		path: '/api/stages/:stageId/works/:workId',
		method: 'get',
	},
	updateStageWork: {
		path: '/api/stages/:stageId/works/:workId',
		method: 'patch',
	},
	deleteStageWork: {
		path: '/api/stages/:stageId/works/:workId',
		method: 'delete',
	},
	getStagesOptions: {
		path: '/api/stages/options',
		method: 'get',
	},
	getStages: {
		path: '/api/stages',
		method: 'get',
	},
	createStage: {
		path: '/api/stages',
		method: 'post',
	},
	getStage: {
		path: '/api/stages/:id',
		method: 'get',
	},
	updateStage: {
		path: '/api/stages/:id',
		method: 'patch',
	},
	deleteStage: {
		path: '/api/stages/:id',
		method: 'delete',
	},
	getFiles: {
		path: '/api/files',
		method: 'get',
	},
	createFile: {
		path: '/api/files',
		method: 'post',
	},
	getFile: {
		path: '/api/files/:id',
		method: 'get',
	},
	updateFile: {
		path: '/api/files/:id',
		method: 'patch',
	},
	deleteFile: {
		path: '/api/files/:id',
		method: 'delete',
	},
	createFiles: {
		path: '/api/files/bulk',
		method: 'post',
	},
	updateFiles: {
		path: '/api/files/bulk',
		method: 'patch',
	},
	deleteFiles: {
		path: '/api/files/bulk',
		method: 'delete',
	},
	copyFile: {
		path: '/api/files/:id/copy',
		method: 'post',
	},
	createFileVersion: {
		path: '/api/files/:id/version',
		method: 'post',
	},
	getFolders: {
		path: '/api/folders',
		method: 'get',
	},
	createFolder: {
		path: '/api/folders',
		method: 'post',
	},
	generateFolderArchive: {
		path: '/api/folders/:id/download-zip',
		method: 'get',
	},
	getFolder: {
		path: '/api/folders/:id',
		method: 'get',
	},
	updateFolder: {
		path: '/api/folders/:id',
		method: 'patch',
	},
	deleteFolder: {
		path: '/api/folders/:id',
		method: 'delete',
	},
	copyFolder: {
		path: '/api/folders/:id/copy',
		method: 'post',
	},
	updateFolders: {
		path: '/api/folders/bulk',
		method: 'patch',
	},
	deleteFolders: {
		path: '/api/folders/bulk/delete',
		method: 'delete',
	},
	viewStorageObject: {
		path: '/api/storage/view/:id',
		method: 'get',
	},
	getStorageItems: {
		path: '/api/storage',
		method: 'get',
	},
	getAllStorageItems: {
		path: '/api/storage/all-items',
		method: 'get',
	},
	reorderStorageItems: {
		path: '/api/storage/reorder',
		method: 'post',
	},
	getTrashObjects: {
		path: '/api/storage/trash-items',
		method: 'get',
	},
	getStorageObjectBySHA256: {
		path: '/api/storage/objects-by-hash/:hash',
		method: 'get',
	},
	getTotalSize: {
		path: '/api/storage/size',
		method: 'get',
	},
	getStorageObjects: {
		path: '/api/storage/objects',
		method: 'get',
	},
	getStorageObject: {
		path: '/api/storage/objects/:id',
		method: 'get',
	},
	deleteStorageObject: {
		path: '/api/storage/objects/:id',
		method: 'delete',
	},
	createChecklistItem: {
		path: '/api/task-checklists/:checklistId/items',
		method: 'post',
	},
	updateChecklistItem: {
		path: '/api/task-checklist-items/:id',
		method: 'patch',
	},
	deleteChecklistItem: {
		path: '/api/task-checklist-items/:id',
		method: 'delete',
	},
	createTaskChecklist: {
		path: '/api/tasks/:id/checklists',
		method: 'post',
	},
	updateTaskChecklist: {
		path: '/api/task-checklists/:id',
		method: 'patch',
	},
	deleteTaskChecklist: {
		path: '/api/task-checklists/:id',
		method: 'delete',
	},
	getTaskLabels: {
		path: '/api/task-labels',
		method: 'get',
	},
	createTaskLabel: {
		path: '/api/task-labels',
		method: 'post',
	},
	updateTaskLabel: {
		path: '/api/task-labels/:id',
		method: 'patch',
	},
	deleteTaskLabel: {
		path: '/api/task-labels/:id',
		method: 'delete',
	},
	getWorkResources: {
		path: '/api/works/:workId/resources',
		method: 'get',
	},
	createWorkResource: {
		path: '/api/works/:workId/resources',
		method: 'post',
	},
	getWorkResource: {
		path: '/api/works/:workId/resources/:resourceId',
		method: 'get',
	},
	updateWorkResource: {
		path: '/api/works/:workId/resources/:resourceId',
		method: 'patch',
	},
	deleteWorkResource: {
		path: '/api/works/:workId/resources/:resourceId',
		method: 'delete',
	},
	getWorkSubcontractors: {
		path: '/api/works/:workId/subcontractors',
		method: 'get',
	},
	createWorkSubcontractor: {
		path: '/api/works/:workId/subcontractors',
		method: 'post',
	},
	getSubcontractorOnWork: {
		path: '/api/works/:workId/subcontractors/:subcontractorId',
		method: 'get',
	},
	updateWorkSubcontractor: {
		path: '/api/works/:workId/subcontractors/:subcontractorId',
		method: 'patch',
	},
	deleteWorkSubcontractor: {
		path: '/api/works/:workId/subcontractors/:subcontractorId',
		method: 'delete',
	},
	getWorksOptions: {
		path: '/api/works/options',
		method: 'get',
	},
	getWorks: {
		path: '/api/works',
		method: 'get',
	},
	createWork: {
		path: '/api/works',
		method: 'post',
	},
	getWork: {
		path: '/api/works/:id',
		method: 'get',
	},
	updateWork: {
		path: '/api/works/:id',
		method: 'patch',
	},
	deleteWork: {
		path: '/api/works/:id',
		method: 'delete',
	},
	getComments: {
		path: '/api/comments',
		method: 'get',
	},
	createComment: {
		path: '/api/comments',
		method: 'post',
	},
	getComment: {
		path: '/api/comments/:id',
		method: 'get',
	},
	updateComment: {
		path: '/api/comments/:id',
		method: 'patch',
	},
	deleteComment: {
		path: '/api/comments/:id',
		method: 'delete',
	},
	getSettings: {
		path: '/api/settings',
		method: 'get',
	},
	getSetting: {
		path: '/api/settings/:key',
		method: 'get',
	},
	setSettingValue: {
		path: '/api/settings/:key',
		method: 'put',
	},
	getUnitMeasuresOptions: {
		path: '/api/unit-measures/options',
		method: 'get',
	},
	getUnitMeasures: {
		path: '/api/unit-measures',
		method: 'get',
	},
	createUnitMeasure: {
		path: '/api/unit-measures',
		method: 'post',
	},
	getUnitMeasure: {
		path: '/api/unit-measures/:id',
		method: 'get',
	},
	updateUnitMeasure: {
		path: '/api/unit-measures/:id',
		method: 'patch',
	},
	deleteUnitMeasure: {
		path: '/api/unit-measures/:id',
		method: 'delete',
	},
	getUsersOptions: {
		path: '/api/users/options',
		method: 'get',
	},
	getUsers: {
		path: '/api/users',
		method: 'get',
	},
	createUser: {
		path: '/api/users',
		method: 'post',
	},
	getUser: {
		path: '/api/users/:id',
		method: 'get',
	},
	updateUser: {
		path: '/api/users/:id',
		method: 'patch',
	},
	deleteUser: {
		path: '/api/users/:id',
		method: 'delete',
	},
	changePassword: {
		path: '/api/users/:id/password',
		method: 'patch',
	},
	deletePassword: {
		path: '/api/users/:id/password',
		method: 'delete',
	},
	getCompanyLegalEntityOptions: {
		path: '/api/legal-entities/options',
		method: 'get',
	},
	getCompanyLegalEntities: {
		path: '/api/legal-entities',
		method: 'get',
	},
	createCompanyLegalEntity: {
		path: '/api/legal-entities',
		method: 'post',
	},
	getCompanyLegalEntity: {
		path: '/api/legal-entities/:id',
		method: 'get',
	},
	updateCompanyLegalEntity: {
		path: '/api/legal-entities/:id',
		method: 'patch',
	},
	deleteCompanyLegalEntity: {
		path: '/api/legal-entities/:id',
		method: 'delete',
	},
	getPlanPaymentsOptions: {
		path: '/api/plan-payments/options',
		method: 'get',
	},
	getPlanPayments: {
		path: '/api/plan-payments',
		method: 'get',
	},
	createPlanPayment: {
		path: '/api/plan-payments',
		method: 'post',
	},
	getPlanPayment: {
		path: '/api/plan-payments/:id',
		method: 'get',
	},
	updatePlanPayment: {
		path: '/api/plan-payments/:id',
		method: 'patch',
	},
	deletePlanPayment: {
		path: '/api/plan-payments/:id',
		method: 'delete',
	},
	createPlanPayments: {
		path: '/api/plan-payments/bulk',
		method: 'post',
	},
	splitPlanPayment: {
		path: '/api/plan-payments/:id/split',
		method: 'post',
	},
	getCashFlows: {
		path: '/api/cash-flows',
		method: 'get',
	},
	createCashFlow: {
		path: '/api/cash-flows',
		method: 'post',
	},
	getCashFlow: {
		path: '/api/cash-flows/:id',
		method: 'get',
	},
	updateCashFlow: {
		path: '/api/cash-flows/:id',
		method: 'patch',
	},
	deleteCashFlow: {
		path: '/api/cash-flows/:id',
		method: 'delete',
	},
	updateCashFlows: {
		path: '/api/cash-flows/bulk',
		method: 'patch',
	},
	getTransactionsOptions: {
		path: '/api/transactions/options',
		method: 'get',
	},
	getTransactions: {
		path: '/api/transactions',
		method: 'get',
	},
	createTransaction: {
		path: '/api/transactions',
		method: 'post',
	},
	getTransaction: {
		path: '/api/transactions/:id',
		method: 'get',
	},
	updateTransaction: {
		path: '/api/transactions/:id',
		method: 'patch',
	},
	deleteTransaction: {
		path: '/api/transactions/:id',
		method: 'delete',
	},
	getFinancialAccountsOptions: {
		path: '/api/financial-accounts/options',
		method: 'get',
	},
	getFinancialAccounts: {
		path: '/api/financial-accounts',
		method: 'get',
	},
	createFinancialAccount: {
		path: '/api/financial-accounts',
		method: 'post',
	},
	getFinancialAccount: {
		path: '/api/financial-accounts/:id',
		method: 'get',
	},
	updateFinancialAccount: {
		path: '/api/financial-accounts/:id',
		method: 'patch',
	},
	deleteFinancialAccount: {
		path: '/api/financial-accounts/:id',
		method: 'delete',
	},
	getFinancialArticlesOptions: {
		path: '/api/financial-articles/options',
		method: 'get',
	},
	getFinancialArticles: {
		path: '/api/financial-articles',
		method: 'get',
	},
	createFinancialArticle: {
		path: '/api/financial-articles',
		method: 'post',
	},
	getFinancialArticle: {
		path: '/api/financial-articles/:id',
		method: 'get',
	},
	updateFinancialArticle: {
		path: '/api/financial-articles/:id',
		method: 'patch',
	},
	deleteFinancialArticle: {
		path: '/api/financial-articles/:id',
		method: 'delete',
	},
	reorderFinancialArticles: {
		path: '/api/financial-articles/reorder/bulk',
		method: 'patch',
	},
	getPaymentStagesOptions: {
		path: '/api/payment-stages/options',
		method: 'get',
	},
	getPaymentStages: {
		path: '/api/payment-stages',
		method: 'get',
	},
	createPaymentStage: {
		path: '/api/payment-stages',
		method: 'post',
	},
	getPaymentStage: {
		path: '/api/payment-stages/:id',
		method: 'get',
	},
	updatePaymentStage: {
		path: '/api/payment-stages/:id',
		method: 'patch',
	},
	deletePaymentStage: {
		path: '/api/payment-stages/:id',
		method: 'delete',
	},
	createPaymentStages: {
		path: '/api/payment-stages/bulk',
		method: 'post',
	},
	getServices: {
		path: '/api/services',
		method: 'get',
	},
	createService: {
		path: '/api/services',
		method: 'post',
	},
	getService: {
		path: '/api/services/:id',
		method: 'get',
	},
	updateService: {
		path: '/api/services/:id',
		method: 'patch',
	},
	deleteService: {
		path: '/api/services/:id',
		method: 'delete',
	},
} as const;
