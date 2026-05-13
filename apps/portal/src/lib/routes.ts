export const routes = {
	dashboard: '/dashboard',
	finances: '/finances',
	planPayments: '/finances/plan-payments',
	planPayment: (id: number | string) => `/finances/plan-payments/${id}`,
	transaction: (id: number | string) => `/finances/operations/${id}`,

	projects: '/projects',
	storageFile: (id: number | string) => `/storage/files/${id}`,
	constructionProjectContract: (projectId: number | string) =>
		`/projects/construction/${projectId}/documents`,
	constructionProjectAgreement: (
		projectId: number | string,
		agreementId: number | string,
	) => `/projects/construction/${projectId}/documents/${agreementId}`,
	constructionProjectReport: (
		projectId: number | string,
		issueId: number | string,
	) => `/projects/construction/${projectId}/construction/reports/${issueId}`,
	constructionProjectProblem: (
		projectId: number | string,
		problemId: number | string,
	) => `/projects/construction/${projectId}/construction/problems/${problemId}`,

	references: '/references',

	////
	/// v2
	///
	// Settings
	settings: '/settings',
	unitMeasures: '/settings/unit-measures',
	unitMeasure: (unitMeasureId: number | string) =>
		`/settings/unit-measures/${unitMeasureId}`,
	taskLabels: '/settings/task-labels',
	projectLabels: '/settings/project-labels',
	legalEntities: '/settings/legal-entities',
	services: '/settings/services',
	service: (id: number | string) => `/services/${id}`,
	// Profile
	profile: '/profile',
	profileActiveSessions: '/profile/active-sessions',
	profileLinkedAccounts: '/profile/linked-accounts',
	profileSecurity: '/profile/security',
	// Storage
	storage: '/storage',
	// Tasks
	tasks: '/tasks',
	task: (id: number | string) => `/tasks/${id}`,
	constructionProjectTasks: (projectId: number | string) =>
		`/projects/construction/${projectId}/tasks}`,
	constructionProjectTask: (projectId: number | string, id: number | string) =>
		`/projects/construction/${projectId}/tasks/${id}`,
	architecturalProjectTask: (projectId: number | string, id: number | string) =>
		`/projects/architectural/${projectId}/tasks/${id}`,
	// Contacts
	contacts: '/contacts',
	contact: (id: number | string) => `/contacts/${id}`,
	contactAuditTrails: (id: number | string) => `/contacts/${id}/audit-trails`,
	contactNotes: (id: number | string) => `/contacts/${id}/notes`,
	contactTasks: (id: number | string) => `/contacts/${id}/tasks`,
	// Counterparties
	counterparties: '/counterparties',
	counterparty: (id: number | string) => `/counterparties/${id}`,
	counterpartyContacts: (id: number | string) =>
		`/counterparties/${id}/contacts`,
	// Finances
	financeOperations: '/finances/operations',
	financeOperation: (id: number | string) => `/finances/operations/${id}`,
	financeMutualSettlements: '/finances/mutual-settlements',
	financeCalendar: '/finances/calendar',
	financeBudgeting: '/finances/budgeting',
	financeReports: '/reports',
	financeReportProfitAndLoss: '/reports/profit-and-loss',
	financeReportCashFlow: '/reports/cash-flow',
	financeCategory: (id: number | string) =>
		`/settings/financial-articles/${id}`,
	// Estimate References
	stages: '/stages',
	stage: (id: number | string) => `/stages/${id}`,
	works: '/works',
	work: (id: number | string) => `/works/${id}`,
	resources: '/resources',
	resource: (id: number | string) => `/resources/${id}`,
	// Supply
	supply: '/supply/dashboard',
	supplyResourcesRequests: '/supply/requests',
	supplyOrders: '/supply/orders',
	supplyRequests: '/supply/supply-requests',
	// Construction projects
	constructionProjects: '/projects/construction',
	constructionProject: (id: number | string) => `/projects/construction/${id}`,
	constructionProjectEstimate: (id: number | string) =>
		`/projects/construction/${id}/estimate`,
	constructionProjectAnalytics: (id: number | string) =>
		`/projects/construction/${id}/analytics`,
	constructionProjectAnalyticsResources: (id: number | string) =>
		`/projects/construction/${id}/analytics/resources`,
	constructionProjectAnalyticsWorks: (id: number | string) =>
		`/projects/construction/${id}/analytics/works`,
	constructionProjectConstruction: (id: number | string) =>
		`/projects/construction/${id}/construction`,
	constructionProjectProblems: (id: number | string) =>
		`/projects/construction/${id}/construction/problems`,
	constructionProjectReports: (id: number | string) =>
		`/projects/construction/${id}/construction/reports`,
	constructionProjectWorkRequests: (id: number | string) =>
		`/projects/construction/${id}/construction/work-requests`,
	constructionProjectMediaFiles: (id: number | string) =>
		`/projects/construction/${id}/construction/media-files`,
	constructionProjectWorkActs: (id: number | string) =>
		`/projects/construction/${id}/construction/work-acts`,
	constructionProjectDesign: (id: number | string) =>
		`/projects/construction/${id}/design`,
	constructionProjectDesignHistoryLogs: (id: number | string) =>
		`/projects/construction/${id}/history-logs`,
	constructionProjectDocuments: (id: number | string) =>
		`/projects/construction/${id}/documents`,
	constructionProjectFinances: (id: number | string) =>
		`/projects/construction/${id}/finances`,
	constructionProjectFinancesAnalytics: (id: number | string) =>
		`/projects/construction/${id}/finances/analytics`,
	constructionProjectFinancesMutualSettlements: (id: number | string) =>
		`/projects/construction/${id}/finances/mutual-settlements`,
	constructionProjectFinancesTransactions: (id: number | string) =>
		`/projects/construction/${id}/finances/transactions`,
	constructionProjectSettings: (id: number | string) =>
		`/projects/construction/${id}/settings`,
	constructionProjectSettingsMembers: (id: number | string) =>
		`/projects/construction/${id}/settings/members`,
	constructionProjectSettingsContacts: (id: number | string) =>
		`/projects/construction/${id}/settings/contacts`,
	constructionProjectSettingsDocumentation: (id: number | string) =>
		`/projects/construction/${id}/settings/documentation`,
	constructionProjectSupply: (id: number | string) =>
		`/projects/construction/${id}/supply`,
	constructionProjectSupplySupplyRequests: (id: number | string) =>
		`/projects/construction/${id}/supply/supply-requests`,
	constructionProjectActivities: (id: number | string) =>
		`/projects/construction/${id}/activities`,
	// Architectural projects
	architecturalProjects: '/projects/architectural',
	architecturalProject: (id: number | string) =>
		`/projects/architectural/${id}`,
	architecturalProjectActivities: (id: number | string) =>
		`/projects/architectural/${id}/activities`,
	architecturalProjectContract: (id: number | string) =>
		`/projects/architectural/${id}/contract`,
	architecturalProjectFinances: (id: number | string) =>
		`/projects/architectural/${id}/finances`,
	architecturalProjectMembers: (id: number | string) =>
		`/projects/architectural/${id}/members`,
	architecturalProjectStorage: (id: number | string) =>
		`/projects/architectural/${id}/storage`,
	architecturalProjectTasks: (id: number | string) =>
		`/projects/architectural/${id}/tasks`,
	// Organization
	financeAccounts: '/finances/accounts',
	financeAccount: (id: number | string) => `/finances/accounts/${id}`,
	financeCategories: '/settings/financial-articles',
	companies: '/settings/legal-entities',
	company: (id: number | string) => `/settings/legal-entities/${id}`,
	// Users
	users: '/users',
	user: (id: number | string) => `/users/${id}`,
	activeSessions: '/active-sessions',
	linkedAccounts: '/linked-accounts',
	security: '/security',
};
