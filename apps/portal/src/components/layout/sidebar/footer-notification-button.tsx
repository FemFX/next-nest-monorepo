'use client';

import { HeaderNotifications } from '@/components/layout/header/tools/notifications/panel';
import { NotificationsPopupWrapper } from '@gravity-ui/components';
import { Bell, BellDot } from '@gravity-ui/icons';
import { Icon, Popup, useMobile } from '@gravity-ui/uikit';
import {
	useGetNotifications,
	useHasUnreadNotifications,
} from '@manage-easy/sdk/hooks/notifications';
import { SidebarMenuBadge, SidebarMenuButton } from '@manage-easy/ui';
import { useDisclosure } from '@mantine/hooks';
import { useRef } from 'react';

export function FooterNotificationButton() {
	const notificationsRef = useRef<HTMLDivElement>(null);
	const [isOpen, { close, toggle }] = useDisclosure(false);
	const isMobile = useMobile();
	const { data } = useHasUnreadNotifications({
		query: {
			refetchInterval: 5000,
		},
	});
	const { data: count } = useGetNotifications({
		query: {
			refetchInterval: 5000,
			select: (data) => data.reduce((a, b) => a + (b.isRead ? 0 : 1), 0),
		},
	});
	return (
		<>
			<SidebarMenuButton onClick={toggle} className="cursor-pointer!">
				<>
					<div className="flex items-center gap-2" ref={notificationsRef}>
						<Icon data={data?.hasUnread ? BellDot : Bell} />
						Уведомления
					</div>
					<Popup
						hasArrow
						anchorElement={notificationsRef.current}
						open={isOpen}
						placement="right"
						offset={isMobile ? undefined : { mainAxis: 50 }}
						onOutsideClick={close}
					>
						<NotificationsPopupWrapper>
							<HeaderNotifications />
						</NotificationsPopupWrapper>
					</Popup>
				</>
			</SidebarMenuButton>
			<SidebarMenuBadge>{count || 0}</SidebarMenuBadge>
		</>
	);
}
