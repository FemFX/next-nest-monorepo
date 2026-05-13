import { Prisma, PrismaClient } from '@prisma/client';
import { architecturalProjectsExtension } from './extensions-v2/architectural-projects';
import { legalEntitiesExtension } from './extensions-v2/legal-entities';
import { auditTrailsExtension } from './extensions/audit-trails';
import { commonExtensions } from './extensions/common';
import { contactsExtension } from './extensions/contacts';
import { counterpartiesExtension } from './extensions/counterparties';
import { filesExtension } from './extensions/files';
import { financialAccountsExtension } from './extensions/finance-accounts';
import { financeArticlesExtension } from './extensions/finance-articles';
import { labelsOnTasksExtension } from './extensions/labels-on-task';
import { projectAgreementsExtension } from './extensions/project-agreements';
import { projectReportsExtension } from './extensions/project-reports';
import { projectStagesExtension } from './extensions/project-stages';
import { projectsExtension } from './extensions/projects';
import { resourcesExtension } from './extensions/resources';
import { stagesExtension } from './extensions/stages';
import { taskMembersExtension } from './extensions/task-members';
import { taskOnEntitiesExtension } from './extensions/task-on-entities';
import { tasksExtension } from './extensions/tasks';
import { unitMeasuresExtension } from './extensions/unit-measures';
import { usersExtension } from './extensions/users';
import { worksExtension } from './extensions/works';

export const extendedPrismaClient = new PrismaClient<
	Prisma.PrismaClientOptions,
	'query' | 'info' | 'warn' | 'error'
>({
	log: [
		{ level: 'query', emit: 'stdout' },
		{ level: 'info', emit: 'stdout' },
		{ level: 'warn', emit: 'stdout' },
		{ level: 'error', emit: 'stdout' },
	],
})
	.$extends(commonExtensions)
	.$extends(projectsExtension)
	.$extends(auditTrailsExtension)
	.$extends(usersExtension)
	.$extends(projectStagesExtension)
	.$extends(projectReportsExtension)
	.$extends(projectAgreementsExtension)
	.$extends(stagesExtension)
	.$extends(worksExtension)
	.$extends(resourcesExtension)
	.$extends(unitMeasuresExtension)
	.$extends(financialAccountsExtension)
	.$extends(tasksExtension)
	.$extends(taskMembersExtension)
	.$extends(architecturalProjectsExtension)
	.$extends(financeArticlesExtension)
	.$extends(counterpartiesExtension)
	.$extends(labelsOnTasksExtension)
	.$extends(taskOnEntitiesExtension)
	.$extends(contactsExtension)
	.$extends(filesExtension)
	.$extends(legalEntitiesExtension);

export type ExtendedPrismaClient = typeof extendedPrismaClient;

// const fakeEnhancedPrismaClient = enhance(extendedPrismaClient);

export type EnhancedPrismaClient = ExtendedPrismaClient; // typeof fakeEnhancedPrismaClient; TODO
