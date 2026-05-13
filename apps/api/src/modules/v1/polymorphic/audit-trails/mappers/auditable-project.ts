import { Priority, ProjectStatus } from '@prisma/client';

import { ProjectEntity } from 'src/modules/v1/projects/projects/entities/project.entity';
import { CounterpartyEntity } from 'src/modules/v2/(counterparties)/counterparties/counterparties.models';

export class AuditableProjectClient {
	id: number;
	title: string;

	constructor(props: typeof CounterpartyEntity.static) {
		this.id = props.id;
		this.title = props.title;
	}
}

export class AuditableProject {
	priority?: Priority;

	status?: ProjectStatus;

	title?: string;

	description?: string;

	deadline?: Date;

	latitude?: number;
	longitude?: number;
	address?: string;
	cadastralNumber?: string;
	distanceFromMKAD?: number;
	contractNumber?: string;
	contractAmount?: number;
	contractDuration?: number;

	managerId?: number;
	architectId?: number;
	foremanId?: number;
	client?: AuditableProjectClient;

	// contacts
	// primaryContact
	// estimates

	isArchived?: boolean;

	constructor(
		props?: Partial<typeof ProjectEntity.static> & {
			foremanId?: number;
			architectId?: number;
			managerId?: number;
		},
	) {
		this.priority = props?.priority;
		this.status = props?.status;
		this.title = props?.title;
		this.description = props?.description ?? undefined;
		this.deadline = props?.deadline ?? undefined;

		this.latitude = props?.latitude;
		this.longitude = props?.longitude;
		this.address = props?.address;
		this.cadastralNumber = props?.cadastralNumber;
		this.distanceFromMKAD = props?.distanceFromMKAD;
		this.contractNumber = props?.contractNumber ?? undefined;
		this.contractAmount = props?.contractAmount;
		this.contractDuration = props?.contractDuration;

		this.managerId = props?.managerId;
		this.architectId = props?.architectId;
		this.foremanId = props?.foremanId;
		this.client = props?.client
			? new AuditableProjectClient(props.client)
			: undefined;

		this.isArchived = props?.isArchived;
	}
}
