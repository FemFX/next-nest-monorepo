import {
	ArchitecturalProjectStatus,
	CounterpartyType,
	Gender,
	OAuthProvider,
	PlatformType,
	Priority,
	ProjectStatus,
	ResourceType,
	Role,
	SocialNetwork,
	SystemFolderType,
	TaskMemberRole,
	TaskStatus,
	TransactionType,
} from '@prisma/client';

export const menuData: Array<{
	name: string;
	tags: { name: string; key: string }[];
}> = [
	{
		name: 'Авторизация',
		tags: [
			{ key: 'auth', name: 'Авторизация' },
			{ key: 'oauth', name: 'OAuth' },
			{ key: 'oauth-accounts', name: 'OAuth Аккаунты' },
			{ key: 'sessions', name: 'Сессии' },
		],
	},
	{
		name: 'Контакты',
		tags: [
			{ key: 'contacts', name: 'Контакты' },
			{ key: 'contact-social-networks', name: 'Социальные сети' },
		],
	},
	{
		name: 'Финансы',
		tags: [{ key: 'finances', name: 'Финансы' }],
	},
	{
		name: 'Полиморфные',
		tags: [
			{ key: 'attachments', name: 'Вложения' },
			{ key: 'audit-trails', name: 'История изменений' },
			{ key: 'comments', name: 'Комментарии' },
		],
	},
	{
		name: 'Профиль',
		tags: [{ key: 'notifications', name: 'Уведомления' }],
	},
	{
		name: 'Проекты',
		tags: [
			{ key: 'projects', name: 'Проекты' },
			{ key: 'projects-stages', name: 'Этапы' },
			{ key: 'projects-works', name: 'Работы' },
			{ key: 'projects-resources', name: 'Ресурсы' },
			{ key: 'project-reports', name: 'Отчеты' },
			{ key: 'project-plan-payments', name: 'Этапы платежей' },
			{ key: 'project-members', name: 'Участники' },
			{ key: 'project-contacts', name: 'Контакты' },
			{
				key: 'project-agreements',
				name: 'Дополнительные соглашения',
			},
		],
	},
	{
		name: 'Справочники',
		tags: [
			{ key: 'counterparties', name: 'Контрагенты' },
			{ key: 'counterparty-contacts', name: 'Контакты в контрагентах' },

			{ key: 'stages', name: 'Этапы' },
			{ key: 'stage-works', name: 'Работы в этапах' },
			{ key: 'stage-checklist-items', name: 'Чеклисты этапов' },

			{ key: 'works', name: 'Работы' },
			{ key: 'work-resources', name: 'Ресурсы в работах' },
			{ key: 'work-subcontractors', name: 'Субподрядчики работ' },
			{ key: 'work-checklist-items', name: 'Чеклисты работ' },

			{ key: 'resources', name: 'Ресурсы' },
			{ key: 'resource-suppliers', name: 'Поставщики ресурсов' },
		],
	},
	{
		name: 'Диск',
		tags: [
			{ key: 'storage', name: 'Диск' },
			{ key: 'storage-objects', name: 'Объекты' },
			{ key: 'folders', name: 'Папки' },
			{ key: 'files', name: 'Файлы' },
		],
	},
	{
		name: 'Снабжение',
		tags: [
			{ key: 'resource-requests', name: 'Потребность' },
			{ key: 'supply-orders', name: 'Заказы' },
		],
	},
	{
		name: 'Задачи',
		tags: [
			{ key: 'tasks', name: 'Задачи' },
			{ key: 'task-members', name: 'Участники' },
			{ key: 'task-checklists', name: 'Чек-Листы' },
			{ key: 'task-checklist-items', name: 'Элементы Чек-Листов' },
			{ key: 'tasks-entities', name: 'Связи' },
		],
	},
	{
		name: 'Архитектурные проекты',
		tags: [{ key: 'architectural-projects', name: 'Архитектурные проекты' }],
	},
	{
		name: 'Системные',
		tags: [{ key: 'availability', name: 'Доступность' }],
	},

	{
		name: 'V3',
		tags: [],
	},
	{
		name: 'Финансы',
		tags: [
			{ key: 'financial-accounts', name: 'Счета компании' },
			{ key: 'financial-articles', name: 'Финансовые статьи' },
			{ key: 'transactions', name: 'Финансовые операции' },
			{ key: 'cash-flows', name: 'ДДС' },
			{ key: 'plan-payments', name: 'Плановые платежи' },
		],
	},
	{
		name: 'Пользователи',
		tags: [{ key: 'users', name: 'Пользователи' }],
	},
	{
		name: 'Шаблоны документов',
		tags: [{ key: 'document-templates', name: 'Шаблоны документов' }],
	},
	{
		name: 'Справочники',
		tags: [
			{ key: 'legal-entities', name: 'Юр. лица компании' },
			{ key: 'unit-measures', name: 'Единицы измерения' },
		],
	},
];

const taskStatusMapper: Record<TaskStatus, string> = {
	Open: 'Открыта',
	InProgress: 'В процессе',
	Done: 'На проверке',
	Completed: 'Завершено',
};

const genderMapper: Record<Gender, string> = {
	Male: 'Мужской',
	Female: 'Женский',
	Ambiguous: 'Неизвестный',
};

export const roleMapper: Record<Role, string> = {
	Manager: 'Менеджер',
	Foreman: 'Прораб',
	Accountant: 'Бухгалтер',
	Architect: 'Архитектор',
	// Client: 'Клиент',
	// GIP: 'ГИП',
	// GAP: 'ГАП',
	Director: 'Директор',
	Engineer: 'Инженер',
	// EngineerOVK: 'Инженер ОВК',
	// ROP: 'РОП',
	Estimator: 'Сметчик',
	// Lawyer: 'Юрист',
	// Marketer: 'Маркетолог',
	// ProjectSupport: 'Сопровождение проекта',
	Supplier: 'Снабженец',
	// TechnicalSupervision: 'Технадзор',
	Admin: 'Админ',
	Owner: 'Владелец',
};

const taskMemberRoleMapper: Record<TaskMemberRole, string> = {
	Assignee: 'Исполнитель',
	Observer: 'Наблюдатель',
	Creator: 'Постановщик',
	CoAssignee: 'Соисполнитель',
};

const transactionTypeMapper: Record<TransactionType, string> = {
	Income: 'Доход',
	Outcome: 'Расход',
	Transfer: 'Перевод',
};

const priorityMapper: Record<Priority, string> = {
	High: 'Высокий',
	Normal: 'Нормальный',
	Low: 'Низкий',
};

const projectStatusMapper: Record<ProjectStatus, string> = {
	Cancelled: 'Отменен',
	Draft: 'Планирование',
	Completed: 'Завершен',
	OnHold: 'На паузе',
	InProgress: 'В процессе',
	Done: 'Завершен',
};

const counterpartyTypeMapper: Record<CounterpartyType, string> = {
	Individual: 'Физ. лицо',
	IndividualEntrepreneur: 'ИП',
	LegalEntity: 'Организация',
};

const resourceTypeMapper: Record<ResourceType, string> = {
	Material: 'Материал',
	Mechanisms: 'Механизм',
	Overhead: 'Накладные расходы',
};

const architecturalProjectStatusMapper: Record<
	ArchitecturalProjectStatus,
	string
> = {
	Cancelled: 'Отменен',
	Draft: 'Планирование',
	Completed: 'Завершен',
	OnHold: 'На паузе',
	InProgress: 'В процессе',
	Done: 'Завершен',
};

const platformTypeMapper: Record<PlatformType, string> = {
	iOS: 'iOS',
	Android: 'Android',
	Browser: 'Браузер',
};

const oAuthProviderMapper: Record<OAuthProvider, string> = {
	Yandex: 'Яндекс ID',
};

const systemFolderTypeMapper: Record<SystemFolderType, string> = {
	Projects: 'Проекты',
	ArchitecturalProjects: 'Архитектурные проекты',
	DocumentTemplates: 'Шаблоны документов',
};

const socialNetworkMapper: Record<SocialNetwork, string> = {
	VK: 'ВКонтакте',
	Telegram: 'Телеграм',
	WhatsApp: 'WhatsApp',
	YouTube: 'YouTube',
};

export const enumMappers = {
	TaskStatus: taskStatusMapper,
	Gender: genderMapper,
	Priority: priorityMapper,
	Role: roleMapper,
	PlatformType: platformTypeMapper,
	OAuthProvider: oAuthProviderMapper,
	ArchitecturalProjectStatus: architecturalProjectStatusMapper,
	ProjectStatus: projectStatusMapper,
	SystemFolderType: systemFolderTypeMapper,
	TaskMemberRole: taskMemberRoleMapper,
	CounterpartyType: counterpartyTypeMapper,
	SocialNetwork: socialNetworkMapper,
	ResourceType: resourceTypeMapper,
	TransactionType: transactionTypeMapper,
};
