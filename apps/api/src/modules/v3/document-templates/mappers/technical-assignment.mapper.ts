import { ProjectSpecificationLine } from '@prisma/client';
import { TechnicalAssignment } from '../interfaces/fields.interface';

const mockFields: TechnicalAssignment = {
	Строки: [],
};

export function technicalAssignmentFieldsMapper(
	data: ProjectSpecificationLine[] | null,
): TechnicalAssignment {
	if (!data || data.length === 0) {
		return mockFields;
	}

	return {
		Строки: data.map((item, i) => ({
			Номер: i + 1,
			Значение: item.value,
		})),
	};
}
