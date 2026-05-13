export const auditTrailTaskMapper = {
	status: 'Статус',
	priority: 'Приоритет',
	coverId: 'Обложка',
	title: 'Заголовок',
	description: 'Описание',
	dueDate: 'Дедлайн',
	parentId: 'Родительская задача',
	checklists: 'Чек-листы',
	attachments: 'Вложения',
	contactIDs: 'Контакты',
	projectIDs: 'Проекты',
	creatorId: 'Постановщик',
	observerIDs: 'Наблюдатели',
	assigneeId: 'Исполнитель',
	coAssigneeIDs: 'Соисполнители',
	startedAt: 'Дата начала',
	doneAt: 'Дата завершения',
	reviewedAt: 'Дата проверки',
	rejectedAt: 'Дата отклонения',
	completedAt: 'Дата выполнения',
	rejectReason: 'Причина отклонения',
	creatorUserId: 'Создатель',
	isArchived: 'Архивировано',
	tags: 'Теги',
};

export const auditTrailTaskAttachmentMapper = {
	id: 'ID Вложения',
	title: 'Название Вложения',
};

export const auditTrailTaskCheckListItemMapper = {
	id: 'ID пункта чек-листа',
	title: 'Название пункта чек-листа',
	isChecked: 'Отмечено',
};

export const auditTrailTaskCheckListMapper = {
	id: 'ID чек-листа',
	title: 'Название чек-листа',
	items: 'Пункты',
};
