import {
	Prisma,
	ProjectAgreementOnSpecificationLineAction,
} from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { BaseEntity, idType, t } from 'src/libs/typebox';

export const projectSpecificationLineInclude = {
	projectAgreementChanges: {
		include: { agreement: { select: { id: true, title: true, number: true } } },
	},
} satisfies Prisma.ProjectSpecificationLineInclude;

export type ProjectSpecificationLineEntityProps =
	Prisma.ProjectSpecificationLineGetPayload<{
		include: typeof projectSpecificationLineInclude;
	}>;
export const ProjectSpecificationLineEntity = Type.Composite([
	BaseEntity,
	Type.Object({
		order: Type.Number({
			description: 'Порядок сортировки',
			minimum: 0,
		}),
		projectId: idType({ description: 'Связь с проектом' }),
		value: Type.String({
			description: 'Значение строки',
		}),
		originalValue: Type.String({
			description: 'Значение строки',
		}),
		action: t.Reference<ProjectAgreementOnSpecificationLineAction>(
			'ProjectAgreementOnSpecificationLineAction',
		),
		prevValues: Type.Optional(
			Type.Array(
				Type.Object({
					value: Type.String(),
					agreementId: idType(),
					title: Type.String(),
				}),
			),
		),
		destination: Type.Optional(
			Type.Object({
				number: Type.String(),
				id: idType(),
				title: Type.String(),
			}),
		),
		// projectAgreementChanges
	}),
]);

export function mapProjectSpecificationLine({
	projectAgreementChanges,
	...props
}: ProjectSpecificationLineEntityProps): typeof ProjectSpecificationLineEntity.static {
	const currentChanges =
		projectAgreementChanges[projectAgreementChanges.length - 1];
	const actualValue =
		projectAgreementChanges.length > 0 ? currentChanges.value : props.value;

	return {
		...props,
		value: actualValue,
		action: currentChanges?.action,
		originalValue: props.value,
		destination:
			projectAgreementChanges.length > 0
				? {
						...currentChanges.agreement,
						title: `Дополнительное соглашение №${currentChanges.agreement.number} ${currentChanges.agreement.title}`,
					}
				: undefined,
		prevValues: projectAgreementChanges
			.slice(0, -1)
			.map((change) => ({
				agreementId: change.agreementId,
				value: change.value,
				title: `Дополнительное соглашение №${change.agreement.number} ${change.agreement.title}`,
			}))
			.reverse(),
	};
}

export const CreateProjectSpecificationLineDto = Type.Composite([
	Type.Pick(ProjectSpecificationLineEntity, ['value', 'order'] as const),
]);
export const CreateProjectSpecificationLinesDto = Type.Object({
	count: Type.Number({ minimum: 0 }),
});
export const HandleProjectSpecificationLinesDto = Type.Object({
	dataToCreate: Type.Array(
		Type.Object({
			value: Type.String(),
			order: Type.Optional(Type.Number()),
		}),
	),
	dataToUpdate: Type.Array(
		Type.Object({
			id: idType(),
			value: Type.String(),
		}),
	),
	dataToDelete: Type.Array(
		Type.Object({
			id: idType(),
			value: Type.Optional(Type.String()),
		}),
	),
});
export const ReorderProjectSpecificationLineDto = Type.Object({
	lineId: Type.Optional(idType({ description: 'Id' })),
	sectionId: Type.Optional(idType({ description: 'Id' })),
	order: Type.Number({ description: 'Сортировка' }),
});
export const UpdateProjectSpecificationLineDto = Type.Partial(
	Type.Pick(CreateProjectSpecificationLineDto, ['value', 'order'] as const),
);
