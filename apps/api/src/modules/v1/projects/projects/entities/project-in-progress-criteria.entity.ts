import { Prisma } from '@prisma/client';
import { Type } from '@sinclair/typebox';

export const projectInProgressCriteriaSelect = {
	contractDuration: true,
	contractNumber: true,
	contractSignedDate: true,
	contractAmount: true,
	clientId: true,
	stages: { select: { works: { select: { id: true } } } },
	projectArchitecturalDocumentationFiles: {
		where: {
			needBeforeStart: true,
		},
		select: {
			needBeforeStart: true,
			fileId: true,
		},
	},
	_count: {
		select: { specificationLines: true, members: true },
	},
} satisfies Prisma.ProjectSelect;

export type ProjectInProgressCriteriaEntityProps = Prisma.ProjectGetPayload<{
	select: typeof projectInProgressCriteriaSelect;
}>;

export const ProjectInProgressCriteriaEntity = Type.Object({
	hasSpecification: Type.Boolean(),
	hasMembers: Type.Boolean(),
	hasStages: Type.Boolean(),
	hasWorks: Type.Boolean(),
	hasClient: Type.Boolean(),
	hasProjectDocumentation: Type.Boolean(),
	hasPositiveContractAmount: Type.Boolean(),
	hasContractSignedDate: Type.Boolean(),
	hasContractNumber: Type.Boolean(),
	hasContractDuration: Type.Boolean(),
});
export function mapProjectInProgressCriteria(
	props: ProjectInProgressCriteriaEntityProps,
) {
	return {
		hasMembers: props._count.members > 0,
		hasSpecification: props._count.specificationLines > 0,
		hasStages: props.stages.length > 0,
		hasWorks:
			props.stages.length > 0 &&
			props.stages.every((stage) => stage.works.length > 0),
		hasClient: !!props.clientId,
		hasProjectDocumentation: props.projectArchitecturalDocumentationFiles
			.filter((e) => e.needBeforeStart)
			.every((e) => !!e.fileId),
		hasPositiveContractAmount: props.contractAmount.gt(0),
		hasContractSignedDate: !!props.contractSignedDate,
		hasContractNumber: !!props.contractNumber,
		hasContractDuration: props.contractDuration > 0,
	};
}
