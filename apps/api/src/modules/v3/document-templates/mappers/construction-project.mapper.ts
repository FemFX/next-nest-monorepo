import { LabelOnProject, Project, ProjectLabel } from '@prisma/client';
import { ConstructionProjectFields } from '../interfaces/fields.interface';
import { prepareDate } from '../utils/dates';
import { prepareString } from '../utils/strings';

const mockFields: ConstructionProjectFields = {
	Название: null,
	Описание: null,
	КрайнийСрок: null,
	Координаты: {
		Широта: null,
		Долгота: null,
	},
	Адрес: null,
	КадастровыйНомер: null,
	Метки: {},
};

export function constructionProjectFieldsMapper(
	data:
		| (Project & {
				labels: (LabelOnProject & {
					label: ProjectLabel;
				})[];
		  })
		| null,
): ConstructionProjectFields {
	if (!data) {
		return mockFields;
	}

	return {
		Название: prepareString(data.title),
		Описание: prepareString(data.description),
		КрайнийСрок: prepareDate(data.deadline),
		Координаты: {
			Широта: data.latitude === 0 ? null : data.latitude,
			Долгота: data.longitude === 0 ? null : data.longitude,
		},
		Адрес: prepareString(data.address),
		КадастровыйНомер: prepareString(data.cadastralNumber),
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
