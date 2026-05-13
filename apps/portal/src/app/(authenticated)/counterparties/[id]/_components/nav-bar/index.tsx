import { HeaderNavBar } from '@/components/layout/nav-bar/header';
import { LinkButton } from '@/components/ui/link-button';
import { routes } from '@/lib/routes';
import { ArrowLeft } from '@gravity-ui/icons';
import { Icon, Tooltip } from '@gravity-ui/uikit';
import { ReactNode } from 'react';
import { CounterpartyNavBarTitle } from './title';

export function CounterpartyNavBar({
	counterpartyId,
	topRight,
	selectedTab,
}: {
	counterpartyId: number;
	topRight?: ReactNode;
	selectedTab?: 'contacts';
}) {
	const basePath = `/counterparties/${counterpartyId}`;
	return (
		<HeaderNavBar
			title={
				<div className="flex items-center gap-4">
					<Tooltip content="Назад к контрагентам" openDelay={0}>
						<LinkButton href={routes.counterparties}>
							<Icon data={ArrowLeft} />
						</LinkButton>
					</Tooltip>
					<CounterpartyNavBarTitle counterpartyId={counterpartyId} />
				</div>
			}
			top={{
				right: topRight,
			}}
			tabs={{
				active: selectedTab ? `${basePath}/${selectedTab}` : basePath,
				items: [
					{ pathname: basePath, title: 'Обзор' },
					{ pathname: `${basePath}/contacts`, title: 'Контакты' },
				],
			}}
		/>
	);
}
