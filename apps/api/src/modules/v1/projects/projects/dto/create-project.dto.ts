import { Priority, ProjectStatus } from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { Nullable } from 'nestjs-typebox';
import { t } from 'src/libs/typebox';

export const CreateProjectDto = Type.Composite([
	Type.Object({
		title: Type.String({
			description: 'Название',
			minLength: 1,
			maxLength: 255,
		}),
	}),
	Type.Partial(
		Type.Object({
			order: Type.Number({
				description: 'Сортировка',
				// default: 0,
			}),
			description: Nullable(
				Type.String({
					description: 'Описание',
					maxLength: 5000,
				}),
			),
			coverId: Nullable(Type.String(), {
				description: 'Обложка',
			}),
			notes: Nullable(
				Type.String({
					description: 'Заметки',
					maxLength: 25000,
				}),
			),
			priority: t.Reference<Priority>('Priority', {
				description: 'Приоритет',
				// default: Priority.Normal,
			}),
			status: t.Reference<ProjectStatus>('ProjectStatus', {
				description: 'Статус',
				// default: ProjectStatus.Draft,
			}),
			deadline: Nullable(t.Date({ format: 'date-time' }), {
				description: 'Крайний срок',
			}),
			latitude: Type.Number({
				description: 'Широта',
				minimum: 0,
				// default: 55.7558,
			}),
			longitude: Type.Number({
				description: 'Долгота',
				minimum: 0,
				// default: 37.6173,
			}),
			address: Type.String({
				description: 'Адрес',
				// default: '',
			}),
			cadastralNumber: Type.String({
				description: 'Кадастровый номер',
				// default: '',
			}),
			distanceFromMKAD: Type.Number({
				description: 'Расстояние от МКАД',
				minimum: 0,
				// default: 0,
			}),
			contractNumber: Nullable(
				Type.String({
					description: 'Номер контракта',
					// default: '',
				}),
			),
			contractSignedDate: Nullable(t.Date({ format: 'date-time' }), {
				description: 'Дата подписания контракта',
			}),
			contractAmount: Type.Number({
				description: 'Сумма контракта',
				minimum: 0,
				// default: 0,
			}),
			contractDuration: Type.Number({
				description: 'Длительность контракта',
				minimum: 0,
				// default: 0,
			}),
			contractDeadline: Nullable(t.Date({ format: 'date-time' }), {
				description: 'Крайний срок по договору',
			}),
			isContractSigned: Type.Boolean({ default: false }),
			clientId: Nullable(
				Type.Number({
					description: 'Идентификатор клиента',
				}),
			),
			companyId: Nullable(
				Type.Number({
					description: 'Идентификатор компании',
				}),
			),
		}),
	),
]);
