import { Clock } from '@/components/layout/header/clock';

import { UserDropdown } from '@/components/layout/header/user-dropdown';
import { ClientOnly } from '@manage-easy/ui';
import { ReactNode, Suspense } from 'react';
import { ChatButton } from './tools/chat/button';
import { HelpButton } from './tools/help';
import { NotificationsButton } from './tools/notifications/button';

export interface HeaderProps {
	breadcrumbs: {
		label: string;
		href?: string;
	}[];
}

export function Header({
	breadcrumbsComponent,
}: { breadcrumbsComponent: ReactNode }) {
	return (
		<header className="flex items-center justify-between gap-1 py-[20px] sm:sr-only sm:gap-0">
			{breadcrumbsComponent}
			<Suspense>
				<ClientOnly>
					<Clock />
				</ClientOnly>
			</Suspense>
			<div className="flex items-center sm:gap-[40px]">
				<div className="flex items-center max-md:hidden md:gap-[16px]">
					<ChatButton />
					<Suspense>
						<NotificationsButton />
					</Suspense>
					<HelpButton />
				</div>
				<div className="sm:hidden! flex!">
					<ChatButton />
				</div>
				<UserDropdown />
			</div>
		</header>
	);
}
