import { useMemo, useState } from 'react';

import dayjs from '@/lib/dayjs';
import {
	NotificationAction,
	type NotificationProps,
	Notifications,
} from '@gravity-ui/components';
import {
	Archive,
	ArrowRotateLeft,
	CircleCheck,
	Funnel,
} from '@gravity-ui/icons';
import { Button, DropdownMenu, Icon } from '@gravity-ui/uikit';
import {
	useArchiveAllNotifications,
	useGetNotifications,
	useUpdateNotification,
} from '@manage-easy/sdk/hooks/notifications';
import { useRouter } from 'next/navigation';

type NotificationFilter = 'all' | 'tasks' | 'commentReplies' | 'archived';
const notificationNotFoundTitle: Record<
	NotificationFilter,
	string | undefined
> = {
	all: undefined,
	tasks: 'Нет уведомлений по задачам',
	commentReplies: 'Нет уведомлений по комментариям',
	archived: 'Нет архивированных уведомлений',
};

export function HeaderNotifications() {
	const router = useRouter();

	const { data, isLoading } = useGetNotifications();

	const { mutateAsync: updateNotification } = useUpdateNotification();
	const { mutateAsync: archiveAll } = useArchiveAllNotifications();

	const [filter, setFilter] = useState<NotificationFilter>('all');

	const filteredNotifications = useMemo(() => {
		if (!data) return [];

		switch (filter) {
			case 'tasks':
				return data.filter((notification) => !notification.isArchived);
			case 'archived':
				return data.filter((notification) => notification.isArchived);
			default:
				return data.filter((notification) => !notification.isArchived);
		}
	}, [data, filter]);

	const notifications = useMemo<NotificationProps[]>(
		() =>
			filteredNotifications.map((notification) => ({
				id: notification.id.toString(),
				title: notification.title,
				content: notification.content,
				formattedDate: dayjs(notification.date).fromNow(),
				// onClick: () => {
				// 	if (notification.href) {
				// 		router.push(notification.href);
				// 	}
				// },
				// theme: notification.theme,
				unread: !notification.isRead,
				archived: notification.isArchived,
				sideActions: (
					<div
						onClick={(e) => e.stopPropagation()}
						onKeyDown={(e) => e.stopPropagation()}
					>
						<NotificationAction
							action={{
								icon: notification.isRead ? ArrowRotateLeft : CircleCheck,
								text: `Отметить как ${
									notification.isRead ? 'непрочитанное' : 'прочитанное'
								}`,
								onClick: () =>
									updateNotification({
										id: Number(notification.id),
										data: { isRead: true },
									}),
							}}
						/>
						<NotificationAction
							action={{
								icon: Archive,
								text: 'Архивировать',
								onClick: () =>
									updateNotification({
										id: Number(notification.id),
										data: { isRead: true, isArchived: true },
									}),
							}}
						/>
					</div>
				),
			})),
		[filteredNotifications, updateNotification],
	);

	return (
		<Notifications
			title="Уведомления"
			isLoading={isLoading}
			notifications={notifications}
			emptyContent={notificationNotFoundTitle[filter]}
			actions={
				<>
					{filter === 'archived' || filteredNotifications.length === 0 ? (
						<Button className="bg-transparent!" disabled>
							<Icon data={Archive} size={16} />
						</Button>
					) : (
						<NotificationAction
							action={{
								icon: Archive,
								text: 'Архивировать все',
								onClick: () => archiveAll(),
							}}
						/>
					)}
					<DropdownMenu
						switcher={
							<NotificationAction
								action={{
									icon: Funnel,
									text: 'Фильтр',
								}}
							/>
						}
						items={[
							{
								text: 'Все',
								action: () => setFilter('all'),
								active: filter === 'all',
							},
							{
								text: 'Задачи',
								action: () => setFilter('tasks'),
								active: filter === 'tasks',
							},
							{
								text: 'Комментарии',
								action: () => setFilter('commentReplies'),
								active: filter === 'commentReplies',
							},
							{
								text: 'Архив',
								action: () => setFilter('archived'),
								active: filter === 'archived',
							},
						]}
					/>
				</>
			}
		/>
	);
}
