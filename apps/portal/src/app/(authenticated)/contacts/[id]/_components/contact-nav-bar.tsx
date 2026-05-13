import { ContactNavBarTitle } from '@/app/(authenticated)/contacts/[id]/_components/contact-nav-bar-title';
import {
	ContactTab,
	getContactTabsInfo,
} from '@/app/(authenticated)/contacts/[id]/_components/tabs';
import type { NavBarProps } from '@/components/layout/nav-bar';
import { HeaderNavBar } from '@/components/layout/nav-bar/header';
import { LinkButton } from '@/components/ui/link-button';
import { routes } from '@/lib/routes';
import { ArrowLeft } from '@gravity-ui/icons';
import { Icon, Tooltip } from '@gravity-ui/uikit';

export function ContactNavBar({
	top,
	pathname,
	selectedTab,
	contactId,
}: {
	top?: NavBarProps['top'];
	pathname: string;
	selectedTab?: ContactTab;
	contactId: number;
}) {
	const { basePath, tabs } = getContactTabsInfo(contactId);

	return (
		<HeaderNavBar
			title={
				<div className="flex items-center gap-4">
					<Tooltip content="Назад к контактам" openDelay={0}>
						<LinkButton href={routes.contacts}>
							<Icon data={ArrowLeft} />
						</LinkButton>
					</Tooltip>
					<ContactNavBarTitle contactId={contactId} />
				</div>
			}
			top={top}
			tabs={{
				active: selectedTab ? `${basePath}/${selectedTab}` : (pathname ?? ''),
				items: [
					{
						pathname: basePath,
						title: 'Обзор',
					},
					...tabs,
				],
			}}
		/>
	);
}
