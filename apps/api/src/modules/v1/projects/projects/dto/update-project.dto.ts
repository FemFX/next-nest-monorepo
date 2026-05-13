import { Type } from '@sinclair/typebox';
import { CreateProjectDto } from './create-project.dto';

export const UpdateProjectDto = Type.Partial(
	Type.Composite([
		Type.Pick(CreateProjectDto, [
			'title',
			'order',
			'coverId',
			'description',
			'notes',
			'address',
			'cadastralNumber',
			'contractAmount',
			'contractDuration',
			'contractNumber',
			'contractSignedDate',
			'contractDeadline',
			'isContractSigned',
			'deadline',
			'description',
			'distanceFromMKAD',
			'latitude',
			'longitude',
			'priority',
			'status',
			'architecturalProjectId',
			'clientId',
			'companyId',
		] as const),
		Type.Object({
			isArchived: Type.Boolean({
				// default: false,
				description: 'Архивирован?',
			}),
		}),
	]),
);
