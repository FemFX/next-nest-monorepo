import type { Metadata } from 'next';

import { CreateCounterpartyButton } from '@/app-configuration/create-buttons/create-counterparty-button';
import { CounterpartiesDataTable } from '@/app-configuration/data-tables/counterparties';
import {
	NavBarContainer,
	NavBarTitle,
	NavBarTopLeft,
	NavBarTopRight,
	NavBarTopSection,
} from '@/components/layout/nav-bar/atoms';
import { ShortNavBarSearch } from '@/components/layout/nav-bar/short-search-input';
import { CounterpartyCategoryTabs } from './_components/counterparty-category-tabs';

export const metadata: Metadata = {
	title: 'Контрагенты',
};

export default function CounterpartiesPage() {
	return (
		<>
			<NavBarContainer>
				<div className="flex flex-col">
					<NavBarTopSection>
						<NavBarTopLeft>
							<NavBarTitle>Контрагенты</NavBarTitle>
							<ShortNavBarSearch />
						</NavBarTopLeft>
						<NavBarTopRight>
							<CreateCounterpartyButton />
						</NavBarTopRight>
					</NavBarTopSection>
					<CounterpartyCategoryTabs />
				</div>
			</NavBarContainer>
			<CounterpartiesDataTable />
		</>
	);
}
