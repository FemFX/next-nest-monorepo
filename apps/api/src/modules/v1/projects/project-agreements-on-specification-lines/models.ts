import {
	Prisma,
	ProjectAgreementOnSpecificationLineAction,
} from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { idType, t } from 'src/libs/typebox';

export const projectAgreementOnSpecificationLineInclude = {
	line: true,
} satisfies Prisma.ProjectAgreementOnSpecificationLineInclude;

export type ProjectAgreementOnSpecificationLineEntityProps =
	Prisma.ProjectAgreementOnSpecificationLineGetPayload<{
		include: typeof projectAgreementOnSpecificationLineInclude;
	}>;
export const ProjectAgreementOnSpecificationLineEntity = Type.Object({
	action: t.Reference<ProjectAgreementOnSpecificationLineAction>(
		'ProjectAgreementOnSpecificationLineAction',
	),
	value: Type.String({
		description: 'Новое значение',
	}),
	lineId: idType(),
	createdAt: t.Date(),
});

export function mapProjectAgreementOnSpecificationLine({
	...props
}: ProjectAgreementOnSpecificationLineEntityProps): typeof ProjectAgreementOnSpecificationLineEntity.static {
	return {
		...props,
	};
}

export const CreateProjectAgreementOnSpecificationLineDto = Type.Composite([
	Type.Pick(ProjectAgreementOnSpecificationLineEntity, [
		'value',
		'action',
	] as const),
	Type.Object({
		lineId: idType(),
	}),
]);

export const UpdateProjectAgreementOnSpecificationLineDto = Type.Pick(
	CreateProjectAgreementOnSpecificationLineDto,
	['value'] as const,
);
