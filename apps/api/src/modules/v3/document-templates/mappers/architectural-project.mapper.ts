import {
	ArchitecturalProject,
	LabelOnArchitecturalProject,
	ProjectLabel,
} from '@prisma/client';
import { ArchitecturalProjectFields } from '../interfaces/fields.interface';
import { prepareDate } from '../utils/dates';
import { prepareString } from '../utils/strings';

const mockFields: ArchitecturalProjectFields = {
	Название: null,
	Описание: null,
	КрайнийСрок: null,
	Требования: null,
	ТехническиеХарактеристики: null,
	Метки: {},
};

export function architecturalProjectFieldsMapper(
	data:
		| (ArchitecturalProject & {
				labels: (LabelOnArchitecturalProject & {
					label: ProjectLabel;
				})[];
		  })
		| null,
): ArchitecturalProjectFields {
	if (!data) {
		return mockFields;
	}

	return {
		Название: prepareString(data.title),
		Описание: prepareString(data.description),
		КрайнийСрок: prepareDate(data.deadline),
		Требования: prepareString(data.requirements),
		ТехническиеХарактеристики: prepareString(data.specification),
		Метки: data.labels
			.flatMap((e) => e.label.title)
			.reduce(
				(acc, curr) => {
					acc[curr] = true;
					return acc;
				},
				{} as Record<string, boolean>,
			),
	};
}
