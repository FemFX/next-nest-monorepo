import { Type } from '@sinclair/typebox';
import { ArchitecturalProjectEntity } from '../entities/architectural-project.entity';

export const UpdateArchitecturalProjectDto = Type.Partial(
	Type.Pick(ArchitecturalProjectEntity, [
		'coverId',
		'priority',
		'status',
		'title',
		'description',
		'notes',
		'deadline',
		'clientId',
		'isArchived',
		'contractAmount',
		'contractDuration',
		'contractNumber',
		'contractSignedDate',
		'contractDeadline',
		'requirements',
		'specification',
		'isContractSigned',
		'companyId',
	] as const),
);
