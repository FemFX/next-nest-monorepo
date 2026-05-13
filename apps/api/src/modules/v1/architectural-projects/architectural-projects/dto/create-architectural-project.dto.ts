import { Type } from '@sinclair/typebox/type';
import { ArchitecturalProjectEntity } from '../entities/architectural-project.entity';

export const CreateArchitecturalProjectDto = Type.Pick(
	ArchitecturalProjectEntity,
	[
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
		'companyId',
	] as const,
);
