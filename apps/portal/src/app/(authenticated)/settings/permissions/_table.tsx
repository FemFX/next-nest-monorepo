'use client';

import { Checkbox } from '@gravity-ui/uikit';
import { Role } from '@manage-easy/sdk/types';
import { Fragment } from 'react';

export interface Permission {
	permissionKey: string;
	actionName: string;
	resourceId: string;
}

export interface Resource {
	resourceId: string;
	resourceName: string;
	actions: Permission[];
}

export interface PermissionGroup {
	groupId: string;
	groupName: string;
	resources: Resource[];
}

export const permissionGroups: (PermissionGroup | Resource)[] = [
	{
		resourceId: 'projects',
		resourceName: 'Проекты - строительство',
		actions: [
			{
				permissionKey: 'projects.view',
				actionName: 'Просмотр',
				resourceId: 'projects',
			},
			{
				permissionKey: 'projects.create',
				actionName: 'Создание',
				resourceId: 'projects',
			},
			{
				permissionKey: 'projects.edit',
				actionName: 'Редактирование',
				resourceId: 'projects',
			},
			{
				permissionKey: 'projects.delete',
				actionName: 'Удаление',
				resourceId: 'projects',
			},
		],
	},
	{
		resourceId: 'architecturalProjects',
		resourceName: 'Проекты - проектирование',
		actions: [
			{
				permissionKey: 'architecturalProjects.view',
				actionName: 'Просмотр',
				resourceId: 'architecturalProjects',
			},
			{
				permissionKey: 'architecturalProjects.create',
				actionName: 'Создание',
				resourceId: 'architecturalProjects',
			},
			{
				permissionKey: 'architecturalProjects.edit',
				actionName: 'Редактирование',
				resourceId: 'architecturalProjects',
			},
			{
				permissionKey: 'architecturalProjects.delete',
				actionName: 'Удаление',
				resourceId: 'architecturalProjects',
			},
		],
	},
	{
		groupId: 'projectTeam',
		groupName: 'Участники строительного проекта',
		resources: [
			{
				resourceId: 'projectMembers',
				resourceName: 'Пользователи в проектах',
				actions: [
					{
						permissionKey: 'projectMembers.view',
						actionName: 'Просмотр',
						resourceId: 'projectMembers',
					},
					{
						permissionKey: 'projectMembers.create',
						actionName: 'Создание',
						resourceId: 'projectMembers',
					},
					{
						permissionKey: 'projectMembers.edit',
						actionName: 'Редактирование',
						resourceId: 'projectMembers',
					},
					{
						permissionKey: 'projectMembers.delete',
						actionName: 'Удаление',
						resourceId: 'projectMembers',
					},
				],
			},
			{
				resourceId: 'projectContacts',
				resourceName: 'Контакты в проектах',
				actions: [
					{
						permissionKey: 'projectContacts.view',
						actionName: 'Просмотр',
						resourceId: 'projectContacts',
					},
					{
						permissionKey: 'projectContacts.create',
						actionName: 'Создание',
						resourceId: 'projectContacts',
					},
					{
						permissionKey: 'projectContacts.edit',
						actionName: 'Редактирование',
						resourceId: 'projectContacts',
					},
					{
						permissionKey: 'projectContacts.delete',
						actionName: 'Удаление',
						resourceId: 'projectContacts',
					},
				],
			},
		],
	},
	{
		groupId: 'constructionCheck',
		groupName: 'Строительный контроль',
		resources: [
			{
				resourceId: 'projectReports',
				resourceName: 'Отчеты по проекту',
				actions: [
					{
						permissionKey: 'projectReports.view',
						actionName: 'Просмотр',
						resourceId: 'projectReports',
					},
					{
						permissionKey: 'projectReports.create',
						actionName: 'Создание',
						resourceId: 'projectReports',
					},
					{
						permissionKey: 'projectReports.edit',
						actionName: 'Редактирование',
						resourceId: 'projectReports',
					},
					{
						permissionKey: 'projectReports.delete',
						actionName: 'Удаление',
						resourceId: 'projectReports',
					},
				],
			},
			{
				resourceId: 'projectStageChecklistItems',
				resourceName: 'Пункты контрольного списка этапов проекта',
				actions: [
					{
						permissionKey: 'projectStageChecklistItems.view',
						actionName: 'Просмотр',
						resourceId: 'projectStageChecklistItems',
					},
					{
						permissionKey: 'projectStageChecklistItems.create',
						actionName: 'Создание',
						resourceId: 'projectStageChecklistItems',
					},
					{
						permissionKey: 'projectStageChecklistItems.edit',
						actionName: 'Редактирование',
						resourceId: 'projectStageChecklistItems',
					},
					{
						permissionKey: 'projectStageChecklistItems.delete',
						actionName: 'Удаление',
						resourceId: 'projectStageChecklistItems',
					},
				],
			},
			{
				resourceId: 'projectWorkChecklistItems',
				resourceName: 'Пункты контрольного списка работ проекта',
				actions: [
					{
						permissionKey: 'projectWorkChecklistItems.view',
						actionName: 'Просмотр',
						resourceId: 'projectWorkChecklistItems',
					},
					{
						permissionKey: 'projectWorkChecklistItems.create',
						actionName: 'Создание',
						resourceId: 'projectWorkChecklistItems',
					},
					{
						permissionKey: 'projectWorkChecklistItems.edit',
						actionName: 'Редактирование',
						resourceId: 'projectWorkChecklistItems',
					},
					{
						permissionKey: 'projectWorkChecklistItems.delete',
						actionName: 'Удаление',
						resourceId: 'projectWorkChecklistItems',
					},
				],
			},
			{
				resourceId: 'projectIssues',
				resourceName: 'Предписания и дефектовки проекта',
				actions: [
					{
						permissionKey: 'projectIssues.view',
						actionName: 'Просмотр',
						resourceId: 'projectIssues',
					},
					{
						permissionKey: 'projectIssues.create',
						actionName: 'Создание',
						resourceId: 'projectIssues',
					},
					{
						permissionKey: 'projectIssues.edit',
						actionName: 'Редактирование',
						resourceId: 'projectIssues',
					},
					{
						permissionKey: 'projectIssues.delete',
						actionName: 'Удаление',
						resourceId: 'projectIssues',
					},
				],
			},
		],
	},
	{
		groupId: 'projectEstimate',
		groupName: 'ГПР и сметы',
		resources: [
			{
				resourceId: 'projectStages',
				resourceName: 'Этапы проекта',
				actions: [
					{
						permissionKey: 'projectStages.view',
						actionName: 'Просмотр',
						resourceId: 'projectStages',
					},
					{
						permissionKey: 'projectStages.create',
						actionName: 'Создание',
						resourceId: 'projectStages',
					},
					{
						permissionKey: 'projectStages.edit',
						actionName: 'Редактирование',
						resourceId: 'projectStages',
					},
					{
						permissionKey: 'projectStages.delete',
						actionName: 'Удаление',
						resourceId: 'projectStages',
					},
				],
			},
			{
				resourceId: 'projectWorks',
				resourceName: 'Работы проекта',
				actions: [
					{
						permissionKey: 'projectWorks.view',
						actionName: 'Просмотр',
						resourceId: 'projectWorks',
					},
					{
						permissionKey: 'projectWorks.create',
						actionName: 'Создание',
						resourceId: 'projectWorks',
					},
					{
						permissionKey: 'projectWorks.edit',
						actionName: 'Редактирование',
						resourceId: 'projectWorks',
					},
					{
						permissionKey: 'projectWorks.delete',
						actionName: 'Удаление',
						resourceId: 'projectWorks',
					},
				],
			},
			{
				resourceId: 'projectResources',
				resourceName: 'Ресурсы проекта',
				actions: [
					{
						permissionKey: 'projectResources.view',
						actionName: 'Просмотр',
						resourceId: 'projectResources',
					},
					{
						permissionKey: 'projectResources.create',
						actionName: 'Создание',
						resourceId: 'projectResources',
					},
					{
						permissionKey: 'projectResources.edit',
						actionName: 'Редактирование',
						resourceId: 'projectResources',
					},
					{
						permissionKey: 'projectResources.delete',
						actionName: 'Удаление',
						resourceId: 'projectResources',
					},
				],
			},
		],
	},
	{
		groupId: 'projectDocuments',
		groupName: 'Документы строительного проекта',
		resources: [
			{
				resourceId: 'projectAgreements',
				resourceName: 'Доп. соглашения',
				actions: [
					{
						permissionKey: 'projectAgreements.view',
						actionName: 'Просмотр',
						resourceId: 'projectAgreements',
					},
					{
						permissionKey: 'projectAgreements.create',
						actionName: 'Создание',
						resourceId: 'projectAgreements',
					},
					{
						permissionKey: 'projectAgreements.edit',
						actionName: 'Редактирование',
						resourceId: 'projectAgreements',
					},
					{
						permissionKey: 'projectAgreements.delete',
						actionName: 'Удаление',
						resourceId: 'projectAgreements',
					},
				],
			},
		],
	},
	{
		groupId: 'supply',
		groupName: 'Снабжение',
		resources: [
			{
				resourceId: 'supplyOrders',
				resourceName: 'Заказы ресурсов',
				actions: [
					{
						permissionKey: 'supplyOrders.view',
						actionName: 'Просмотр',
						resourceId: 'supplyOrders',
					},
					{
						permissionKey: 'supplyOrders.create',
						actionName: 'Создание',
						resourceId: 'supplyOrders',
					},
					{
						permissionKey: 'supplyOrders.edit',
						actionName: 'Редактирование',
						resourceId: 'supplyOrders',
					},
					{
						permissionKey: 'supplyOrders.delete',
						actionName: 'Удаление',
						resourceId: 'supplyOrders',
					},
				],
			},
			{
				resourceId: 'supplyRequests',
				resourceName: 'Потребности в ресурсах',
				actions: [
					{
						permissionKey: 'supplyRequests.view',
						actionName: 'Просмотр',
						resourceId: 'supplyRequests',
					},
					{
						permissionKey: 'supplyRequests.create',
						actionName: 'Создание',
						resourceId: 'supplyRequests',
					},
					{
						permissionKey: 'supplyRequests.edit',
						actionName: 'Редактирование',
						resourceId: 'supplyRequests',
					},
					{
						permissionKey: 'supplyRequests.delete',
						actionName: 'Удаление',
						resourceId: 'supplyRequests',
					},
				],
			},
		],
	},
	{
		groupId: 'finances',
		groupName: 'Финансы',
		resources: [
			{
				resourceId: 'financialAccounts',
				resourceName: 'Счета компании',
				actions: [
					{
						permissionKey: 'financialAccounts.view',
						actionName: 'Просмотр',
						resourceId: 'financialAccounts',
					},
					{
						permissionKey: 'financialAccounts.create',
						actionName: 'Создание',
						resourceId: 'financialAccounts',
					},
					{
						permissionKey: 'financialAccounts.edit',
						actionName: 'Редактирование',
						resourceId: 'financialAccounts',
					},
					{
						permissionKey: 'financialAccounts.delete',
						actionName: 'Удаление',
						resourceId: 'financialAccounts',
					},
				],
			},
			{
				resourceId: 'transactions',
				resourceName: 'Финансовые операции',
				actions: [
					{
						permissionKey: 'transactions.view',
						actionName: 'Просмотр',
						resourceId: 'transactions',
					},
					{
						permissionKey: 'transactions.create',
						actionName: 'Создание',
						resourceId: 'transactions',
					},
					{
						permissionKey: 'transactions.edit',
						actionName: 'Редактирование',
						resourceId: 'transactions',
					},
					{
						permissionKey: 'transactions.delete',
						actionName: 'Удаление',
						resourceId: 'transactions',
					},
				],
			},
			{
				resourceId: 'financialArticles',
				resourceName: 'Статьи финансового учета',
				actions: [
					{
						permissionKey: 'financialArticles.view',
						actionName: 'Просмотр',
						resourceId: 'financialArticles',
					},
					{
						permissionKey: 'financialArticles.create',
						actionName: 'Создание',
						resourceId: 'financialArticles',
					},
					{
						permissionKey: 'financialArticles.edit',
						actionName: 'Редактирование',
						resourceId: 'financialArticles',
					},
					{
						permissionKey: 'financialArticles.delete',
						actionName: 'Удаление',
						resourceId: 'financialArticles',
					},
				],
			},
		],
	},
	{
		groupId: 'contactsAndCounterparties',
		groupName: 'Контакты / контрагенты',
		resources: [
			{
				resourceId: 'contacts',
				resourceName: 'Контакты',
				actions: [
					{
						permissionKey: 'contacts.view',
						actionName: 'Просмотр',
						resourceId: 'contacts',
					},
					{
						permissionKey: 'contacts.create',
						actionName: 'Создание',
						resourceId: 'contacts',
					},
					{
						permissionKey: 'contacts.edit',
						actionName: 'Редактирование',
						resourceId: 'contacts',
					},
					{
						permissionKey: 'contacts.delete',
						actionName: 'Удаление',
						resourceId: 'contacts',
					},
				],
			},
			{
				resourceId: 'counterparties',
				resourceName: 'Контрагенты',
				actions: [
					{
						permissionKey: 'contractors.view',
						actionName: 'Просмотр',
						resourceId: 'contractors',
					},
					{
						permissionKey: 'counterparties.create',
						actionName: 'Создание',
						resourceId: 'contractors',
					},
					{
						permissionKey: 'counterparties.edit',
						actionName: 'Редактирование',
						resourceId: 'contractors',
					},
					{
						permissionKey: 'counterparties.delete',
						actionName: 'Удаление',
						resourceId: 'contractors',
					},
				],
			},
		],
	},
	{
		groupId: 'references',
		groupName: 'Номенклатура',
		resources: [
			{
				resourceId: 'stages',
				resourceName: 'Номенклатура этапов',
				actions: [
					{
						permissionKey: 'stages.view',
						actionName: 'Просмотр',
						resourceId: 'stages',
					},
					{
						permissionKey: 'stages.create',
						actionName: 'Создание',
						resourceId: 'stages',
					},
					{
						permissionKey: 'stages.edit',
						actionName: 'Редактирование',
						resourceId: 'stages',
					},
					{
						permissionKey: 'stages.delete',
						actionName: 'Удаление',
						resourceId: 'stages',
					},
				],
			},
			{
				resourceId: 'works',
				resourceName: 'Номенклатура работ',
				actions: [
					{
						permissionKey: 'works.view',
						actionName: 'Просмотр',
						resourceId: 'works',
					},
					{
						permissionKey: 'works.create',
						actionName: 'Создание',
						resourceId: 'works',
					},
					{
						permissionKey: 'works.edit',
						actionName: 'Редактирование',
						resourceId: 'referenceWork',
					},
					{
						permissionKey: 'works.delete',
						actionName: 'Удаление',
						resourceId: 'referenceWork',
					},
				],
			},
			{
				resourceId: 'resources',
				resourceName: 'Номенклатура ресурсов',
				actions: [
					{
						permissionKey: 'resources.view',
						actionName: 'Просмотр',
						resourceId: 'resources',
					},
					{
						permissionKey: 'resources.create',
						actionName: 'Создание',
						resourceId: 'resources',
					},
					{
						permissionKey: 'resources.edit',
						actionName: 'Редактирование',
						resourceId: 'resources',
					},
					{
						permissionKey: 'resources.delete',
						actionName: 'Удаление',
						resourceId: 'resources',
					},
				],
			},
			{
				resourceId: 'unitMeasures',
				resourceName: 'Номенклатура единиц измерения',
				actions: [
					{
						permissionKey: 'unitMeasures.view',
						actionName: 'Просмотр',
						resourceId: 'unitMeasures',
					},
					{
						permissionKey: 'unitMeasures.create',
						actionName: 'Создание',
						resourceId: 'unitMeasures',
					},
					{
						permissionKey: 'unitMeasures.edit',
						actionName: 'Редактирование',
						resourceId: 'unitMeasures',
					},
					{
						permissionKey: 'unitMeasures.delete',
						actionName: 'Удаление',
						resourceId: 'unitMeasures',
					},
				],
			},
		],
	},
	{
		resourceId: 'drive',
		resourceName: 'Диск',
		actions: [
			{
				permissionKey: 'disk.view',
				actionName: 'Просмотр',
				resourceId: 'drive',
			},
			{
				permissionKey: 'disk.create',
				actionName: 'Создание папок и загрузка файлов',
				resourceId: 'drive',
			},
			{
				permissionKey: 'disk.edit',
				actionName: 'Редактирование файлов и папок',
				resourceId: 'drive',
			},
			{
				permissionKey: 'disk.delete',
				actionName: 'Удаление файлов и папок',
				resourceId: 'drive',
			},
		],
	},
	{
		resourceId: 'tasks',
		resourceName: 'Задачи',
		actions: [
			{
				permissionKey: 'tasks.view',
				actionName: 'Просмотр',
				resourceId: 'tasks',
			},
			{
				permissionKey: 'tasks.create',
				actionName: 'Создание',
				resourceId: 'tasks',
			},
			{
				permissionKey: 'tasks.edit',
				actionName: 'Редактирование',
				resourceId: 'tasks',
			},
			{
				permissionKey: 'tasks.delete',
				actionName: 'Удаление',
				resourceId: 'tasks',
			},
		],
	},
];

function allPermissionKeys(): string[] {
	return permissionGroups
		.flatMap((g) => ('resources' in g ? g.resources : [g]))
		.flatMap((r) => r.actions)
		.map((a) => a.permissionKey);
}

function buildEmptyPermissions(): Record<string, boolean> {
	const allKeys = allPermissionKeys();
	const result: Record<string, boolean> = {};
	for (const key of allKeys) {
		result[key] = false;
	}
	return result;
}

function grantPermissions(
	base: Record<string, boolean>,
	keysToGrant: string[],
): Record<string, boolean> {
	for (const k of keysToGrant) {
		base[k] = true;
	}
	return base;
}

function keysByGroup(groupIds: string[]): string[] {
	const relevantKeys: string[] = [];
	for (const group of permissionGroups) {
		if ('groupId' in group) {
			if (groupIds.includes(group.groupId)) {
				for (const resource of group.resources) {
					for (const action of resource.actions) {
						relevantKeys.push(action.permissionKey);
					}
				}
			}
		} else {
			for (const action of group.actions) {
				relevantKeys.push(action.permissionKey);
			}
		}
	}
	return relevantKeys;
}

function keysByResource(resourceIds: string[]): string[] {
	const relevantKeys: string[] = [];
	for (const group of permissionGroups) {
		if ('groupId' in group) {
			for (const resource of group.resources) {
				if (resourceIds.includes(resource.resourceId)) {
					for (const action of resource.actions) {
						relevantKeys.push(action.permissionKey);
					}
				}
			}
		} else {
			for (const action of group.actions) {
				relevantKeys.push(action.permissionKey);
			}
		}
	}
	return relevantKeys;
}

function filterKeysBySuffix(keys: string[], suffixes: string[]): string[] {
	return keys.filter((key) => suffixes.some((s) => key.endsWith(s)));
}

export const permissionRoles: Record<Role, Record<string, boolean>> = {
	[Role.Owner]: (() => {
		const allPerms = buildEmptyPermissions();
		return grantPermissions(allPerms, allPermissionKeys());
	})(),
	[Role.Admin]: (() => {
		const allPerms = buildEmptyPermissions();
		return grantPermissions(allPerms, allPermissionKeys());
	})(),
	[Role.Director]: (() => {
		const allPerms = buildEmptyPermissions();
		return grantPermissions(allPerms, allPermissionKeys());
	})(),
	// [Role.Client]: (() => {
	// 	const perms = buildEmptyPermissions();
	// 	const projectKeys = keysByGroup(['projects']);
	// 	const viewProjectKeys = filterKeysBySuffix(projectKeys, ['.view']);
	// 	grantPermissions(perms, viewProjectKeys);
	// 	return perms;
	// })(),
	[Role.Supplier]: (() => {
		const perms = buildEmptyPermissions();
		const resourcesKeys = keysByGroup(['resources']);
		grantPermissions(perms, resourcesKeys);
		const projectKeys = keysByGroup(['projects']);
		const allowed = filterKeysBySuffix(projectKeys, [
			'.view',
			'.create',
			'.edit',
		]);
		grantPermissions(perms, allowed);
		return perms;
	})(),
	[Role.Architect]: (() => {
		const perms = buildEmptyPermissions();
		const archKeys = keysByResource(['architecturalProject']);
		grantPermissions(perms, archKeys);
		const projectsKeys = keysByGroup(['projects']);
		const otherProjects = projectsKeys.filter((k) => !archKeys.includes(k));
		const viewOnly = filterKeysBySuffix(otherProjects, ['.view']);
		grantPermissions(perms, viewOnly);
		const others = keysByGroup([
			'finance',
			'references',
			'documents',
			'contacts',
			'resources',
		]);
		const otherView = filterKeysBySuffix(others, ['.view']);
		grantPermissions(perms, otherView);
		return perms;
	})(),
	[Role.Manager]: (() => {
		const perms = buildEmptyPermissions();
		const projectKeys = keysByGroup(['projects']);
		grantPermissions(perms, projectKeys);
		const contactKeys = keysByGroup(['contacts']);
		grantPermissions(perms, contactKeys);
		const financeKeys = keysByGroup(['finance']);
		const financeView = filterKeysBySuffix(financeKeys, ['.view']);
		grantPermissions(perms, financeView);
		const otherGroups = keysByGroup(['references', 'documents', 'resources']);
		const otherView = filterKeysBySuffix(otherGroups, ['.view']);
		grantPermissions(perms, otherView);
		return perms;
	})(),
	[Role.Foreman]: (() => {
		const perms = buildEmptyPermissions();
		const constructionKeys = keysByResource([
			'constructionProject',
			'projectStage',
			'stageChecklistItem',
		]);
		grantPermissions(perms, constructionKeys);
		const projectKeys = keysByGroup(['projects']);
		const otherProjects = projectKeys.filter(
			(k) => !constructionKeys.includes(k),
		);
		const projectViewOnly = filterKeysBySuffix(otherProjects, ['.view']);
		grantPermissions(perms, projectViewOnly);
		const others = keysByGroup([
			'references',
			'documents',
			'contacts',
			'resources',
		]);
		const viewOthers = filterKeysBySuffix(others, ['.view']);
		grantPermissions(perms, viewOthers);

		return perms;
	})(),
	[Role.Engineer]: (() => {
		const perms = buildEmptyPermissions();
		const projectAll = keysByGroup(['projects']);
		const noDelete = filterKeysBySuffix(projectAll, [
			'.view',
			'.create',
			'.edit',
		]);
		grantPermissions(perms, noDelete);
		const otherGroups = keysByGroup([
			'finance',
			'references',
			'documents',
			'contacts',
			'resources',
		]);
		const otherView = filterKeysBySuffix(otherGroups, ['.view']);
		grantPermissions(perms, otherView);
		return perms;
	})(),
	[Role.Estimator]: (() => {
		const perms = buildEmptyPermissions();
		const financeKeys = keysByGroup(['finance']);
		grantPermissions(perms, financeKeys);
		const otherKeys = allPermissionKeys().filter(
			(k) => !financeKeys.includes(k),
		);
		const otherView = filterKeysBySuffix(otherKeys, ['.view']);
		grantPermissions(perms, otherView);
		return perms;
	})(),
	[Role.Accountant]: (() => {
		const perms = buildEmptyPermissions();
		const allKeys = allPermissionKeys();
		const financeKeys = keysByGroup(['finance']);
		grantPermissions(perms, financeKeys);
		const otherKeys = allKeys.filter((key) => !financeKeys.includes(key));
		const otherView = filterKeysBySuffix(otherKeys, ['.view']);
		grantPermissions(perms, otherView);

		return perms;
	})(),
};

const roles = [
	{ value: Role.Owner, title: 'Владелец портала' },
	{ value: Role.Admin, title: 'Админ' },
	{ value: Role.Director, title: 'Директор' },

	{ value: Role.Accountant, title: 'Бухгалтер' },
	{ value: Role.Supplier, title: 'Снабженец' },
	{ value: Role.Estimator, title: 'Сметчик' },

	{ value: Role.Engineer, title: 'Инженер' },
	{ value: Role.Architect, title: 'Архитектор' },

	{ value: Role.Foreman, title: 'Прораб' },

	{ value: Role.Manager, title: 'Менеджер' },

	// { value: Role.Client, title: 'Клиент' },
];

export function PermissionsTable() {
	return (
		<div className="size-full overflow-x-auto border border-gray-300 rounded-[8px]">
			<table className="min-w-max relative">
				<thead className="bg-gray-100">
					<tr>
						<th className="sticky top-0 left-0 z-40 bg-slate-100 border-r border-b border-gray-300 p-2 text-left min-w-[200px]">
							Название / Действие
						</th>
						{roles.map((role) => (
							<th
								key={role.value}
								className="sticky top-0 z-30 bg-slate-100 border-b border-gray-300 p-2 text-center min-w-[120px]"
							>
								{role.title}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{permissionGroups.map((group) =>
						'groupId' in group ? (
							<Fragment key={group.groupId}>
								<tr className="bg-slate-200">
									<td className="sticky left-0 z-20 border-gray-300 border-b border-r p-2 font-semibold min-w-[200px]">
										{group.groupName}
									</td>
									<td
										className=" border-gray-300 border-b border-r"
										colSpan={roles.length}
									/>
								</tr>
								{group.resources.map((resource) => (
									<Fragment key={resource.resourceId}>
										<tr className="bg-slate-50">
											<td className="sticky left-0 z-20 border-b border-r border-gray-300 p-2 pl-6 font-medium min-w-[200px]">
												{resource.resourceName}
											</td>
											<td
												className="border-gray-300 border-b border-r"
												colSpan={roles.length}
											/>
										</tr>
										{resource.actions.map((action) => (
											<tr key={action.permissionKey}>
												<td className="sticky left-0 z-30 bg-white border-b border-r border-gray-300 p-2 pl-10 min-w-[200px]">
													{action.actionName}
												</td>
												{roles.map((role) => (
													<td
														key={role.value}
														className="bg-white border-b border-gray-300 text-center p-2"
													>
														<Checkbox
															checked={
																permissionRoles[role.value]?.[
																	action.permissionKey
																] ?? false
															}
															controlProps={{ readOnly: false }}
														/>
													</td>
												))}
											</tr>
										))}
									</Fragment>
								))}
							</Fragment>
						) : (
							<Fragment key={group.resourceId}>
								<tr className="bg-slate-50">
									<td className="sticky left-0 z-20 border-b border-r border-gray-300 p-2 pl-6 font-medium min-w-[200px]">
										{group.resourceName}
									</td>
									<td
										className="border-gray-300 border-b border-r"
										colSpan={roles.length}
									/>
								</tr>
								{group.actions.map((action) => (
									<tr key={action.permissionKey}>
										<td className="sticky left-0 z-30 bg-white border-b border-r border-gray-300 p-2 pl-10 min-w-[200px]">
											{action.actionName}
										</td>
										{roles.map((role) => (
											<td
												key={role.value}
												className="bg-white border-b border-gray-300 text-center p-2"
											>
												<Checkbox
													checked={
														permissionRoles[role.value]?.[
															action.permissionKey
														] ?? false
													}
													controlProps={{ readOnly: false }}
												/>
											</td>
										))}
									</tr>
								))}
							</Fragment>
						),
					)}
				</tbody>
			</table>
		</div>
	);
}
