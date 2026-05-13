import { Type } from '@sinclair/typebox';
import { Nullable } from 'nestjs-typebox';
import { idType, t } from 'src/libs/typebox';

export const UpdateGanttWorkDto = Type.Partial(
	Type.Object({
		parentId: Nullable(
			idType({
				description: 'Идентификатор этапа',
			}),
		),
		startDate: t.Date({
			format: 'date-time',
			description: 'Дата начала работы',
		}),
		endDate: t.Date({
			format: 'date-time',
			description: 'Дата завершения работы',
		}),
		shouldUpdateDependencies: Type.Boolean({
			description: 'Указывает, нужно ли обновлять зависимости',
		}),
	}),
);
