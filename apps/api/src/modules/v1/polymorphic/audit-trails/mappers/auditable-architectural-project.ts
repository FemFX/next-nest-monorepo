import {
	ArchitecturalProjectStatus,
	Counterparty,
	Priority,
} from '@prisma/client';
import { ArchitecturalProjectEntity } from '../../../architectural-projects/architectural-projects/entities/architectural-project.entity';

export class AuditableArchitecturalProjectClient {
	id: number;
	title: string;

	constructor(props: Counterparty) {
		this.id = props.id;
		this.title = props.title;
	}
}

export class AuditableArchitecturalProject {
	/** Приоритет */

	priority?: Priority;
	/** Статус */

	status?: ArchitecturalProjectStatus;

	/**
	 * Название
	 * @example 'Арми ГБ 250 - Иванов'
	 */
	title?: string;

	/** Крайний срок */
	deadline?: Date;

	/** Id строительного проекта */
	constructionProjectId?: number;

	/** Id папки архитектурного проекта */
	folderId?: number;

	/** Клиент (контрагент) */
	client?: AuditableArchitecturalProjectClient;

	/** Id пользователя, создавшего проект */
	creatorId?: number;

	/** Запись архивирована? */
	isArchived?: boolean;

	constructor(props?: typeof ArchitecturalProjectEntity.static) {
		this.priority = props?.priority;
		this.status = props?.status;
		this.title = props?.title;
		this.deadline = props?.deadline ?? undefined;
		this.client = props?.client ?? undefined;
		this.isArchived = props?.isArchived;
	}
}
