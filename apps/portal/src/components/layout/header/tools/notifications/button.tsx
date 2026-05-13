'use client';

import { HeaderNotifications } from '@/components/layout/header/tools/notifications/panel';
import { NotificationsPopupWrapper } from '@gravity-ui/components';
import { Bell, BellDot } from '@gravity-ui/icons';
import { Popup, useMobile } from '@gravity-ui/uikit';
import { useHasUnreadNotifications } from '@manage-easy/sdk/hooks/notifications';
import { useDisclosure } from '@mantine/hooks';
import { useRef } from 'react';
import { ToolButton } from '../tool-button';

export function NotificationsButton() {
	const notificationsRef = useRef<HTMLButtonElement>(null);
	const [isOpen, { close, toggle }] = useDisclosure(false);
	const isMobile = useMobile();
	const { data } = useHasUnreadNotifications({
		query: {
			refetchInterval: 5000,
		},
	});

	return (
		<>
			<ToolButton
				ref={notificationsRef}
				icon={data?.hasUnread ? BellDot : Bell}
				onClick={toggle}
			/>
			<Popup
				hasArrow
				anchorElement={notificationsRef.current}
				open={isOpen}
				placement={isMobile ? 'bottom' : 'bottom-end'}
				offset={isMobile ? { mainAxis: -70, crossAxis: 10 } : undefined}
				onOutsideClick={close}
			>
				<NotificationsPopupWrapper>
					<HeaderNotifications />
				</NotificationsPopupWrapper>
			</Popup>
		</>
	);
}
