import { contactsService } from '@manage-easy/sdk/axios';
import type { Metadata } from 'next';

import { ViewSwitcherPanel } from '@/components/layout/nav-bar';

import { CreateTaskButton } from '@/app-configuration/create-buttons/create-task-button';
import { TasksDataTable } from '@/app-configuration/data-tables/tasks';
import { ContactNavBar } from '@/app/(authenticated)/contacts/[id]/_components/contact-nav-bar';
import { routes } from '@/lib/routes';
import { TaskableEntity } from '@manage-easy/sdk/types';
import { TasksKanban } from '../../../tasks/_components/kanban';

type Params = Promise<{ id: string }>;

export async function generateMetadata({
	params,
}: {
	params: Params;
}): Promise<Metadata> {
	const { id } = await params;
	return contactsService
		.getContact(Number(id))
		.then(({ data: contact }) => ({ title: `${contact.title} | Задачи` }))
		.catch(() => ({}));
}

export default async function ContactTasksPage({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;
	const contactId = Number(id);
	const pathname = routes.contactTasks(id);
	return (
		<>
			<ContactNavBar
				top={{
					viewSwitcher: ['kanban', 'table'],
					right: (
						<CreateTaskButton
							entity={{
								entityType: TaskableEntity.Contact,
								entityId: contactId,
							}}
						/>
					),
				}}
				pathname={pathname}
				selectedTab="tasks"
				contactId={contactId}
			/>
			<ViewSwitcherPanel id="table" views={['kanban', 'table']}>
				<TasksDataTable
					entity={{ entityId: contactId, entityType: TaskableEntity.Contact }}
				/>
			</ViewSwitcherPanel>
			<ViewSwitcherPanel
				id="kanban"
				views={['kanban', 'table']}
				className="overflow-hidden"
			>
				<TasksKanban
					entity={{ entityId: contactId, entityType: TaskableEntity.Contact }}
				/>
			</ViewSwitcherPanel>
		</>
	);
}
