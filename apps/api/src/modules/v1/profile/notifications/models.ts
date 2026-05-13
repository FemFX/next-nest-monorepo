import { Type } from '@sinclair/typebox';
import { idType, t } from 'src/libs/typebox';

export const NotificationEntity = Type.Object({
	id: idType(),
	title: Type.String({ description: 'Заголовок' }),
	content: Type.String({ description: 'Содержание' }),
	isRead: Type.Boolean({
		description: 'Прочитано?',
		// default: false
	}),
	isArchived: Type.Boolean({
		description: 'Архивировано?',
		// default: false
	}),
	date: t.Date({ description: 'Дата создания', readOnly: true }),
});

export const UpdateNotificationDto = Type.Partial(
	Type.Pick(NotificationEntity, ['isRead', 'isArchived'] as const),
);
