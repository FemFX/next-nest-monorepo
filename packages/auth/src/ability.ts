import {
	AbilityBuilder,
	type MongoAbility,
	createMongoAbility,
} from '@casl/ability';
import { z } from 'zod';

import { permissions } from './permissions';

import { RoleEnum } from './roles';
import {
	architecturalProjectMemberSubject,
	architecturalProjectSubject,
	commentSubject,
	contactSubject,
	counterpartySubject,
	fileSubject,
	financialAccountSubject,
	financialArticleSubject,
	folderSubject,
	projectAgreementSubject,
	projectContactSubject,
	projectMemberSubject,
	projectProblemSubject,
	projectReportSubject,
	projectResourceSubject,
	projectStageChecklistItemSubject,
	projectStageSubject,
	projectSubject,
	projectWorkChecklistItemSubject,
	projectWorkSubject,
	resourceSubject,
	stageSubject,
	supplyOrderSubject,
	supplyRequestSubject,
	taskSubject,
	transactionSubject,
	unitMeasureSubject,
	userSubject,
	workSubject,
} from './subjects';

export * from './models';

export * from './roles';

const appAbilitiesSchema = z.union([
	architecturalProjectSubject,
	architecturalProjectMemberSubject,
	commentSubject,
	contactSubject,
	counterpartySubject,
	fileSubject,
	financialAccountSubject,
	financialArticleSubject,
	folderSubject,
	projectSubject,
	projectAgreementSubject,
	projectContactSubject,
	projectMemberSubject,
	projectProblemSubject,
	projectReportSubject,
	projectResourceSubject,
	projectStageSubject,
	projectStageChecklistItemSubject,
	projectWorkSubject,
	projectWorkChecklistItemSubject,
	resourceSubject,
	stageSubject,
	supplyOrderSubject,
	supplyRequestSubject,
	taskSubject,
	transactionSubject,
	unitMeasureSubject,
	userSubject,
	workSubject,
	z.tuple([
		z.union([
			z.literal('manage'),
			z.literal('create'),
			z.literal('read'),
			z.literal('update'),
			z.literal('delete'),
		]),
		z.literal('all'),
	]),
]);

type AppAbilities = z.infer<typeof appAbilitiesSchema>;

export type AppAbility = MongoAbility<AppAbilities>;

export const defineAbilityFor = (
	user: {
		id: number;
		role: `${RoleEnum}`;
	} | null,
) => {
	const builder = new AbilityBuilder<AppAbility>(createMongoAbility);

	if (user) {
		if (typeof permissions[user.role] !== 'function') {
			throw new Error(`Invalid role: ${user.role}`);
		}

		permissions[user.role](user, builder);

		if (user.role !== 'Owner' && user.role !== 'Admin') {
			builder.cannot('delete', 'all');
		}

		if (user.role !== 'Owner') {
			builder.cannot('delete', 'Comment', {
				userId: {
					$ne: user.id,
				},
			});
		}
	}

	const ability = builder.build({
		detectSubjectType(subject) {
			return subject.__typename;
		},
	});

	ability.can = ability.can.bind(ability);
	ability.cannot = ability.cannot.bind(ability);

	return ability;
};
