import { CreateContactButton } from '@/app-configuration/create-buttons/create-contact-button';
import { ContactsDataTable } from '@/app-configuration/data-tables/contacts';
import {
	NavBarContainer,
	NavBarTitle,
	NavBarTopLeft,
	NavBarTopRight,
	NavBarTopSection,
} from '@/components/layout/nav-bar/atoms';
import type { Metadata } from 'next';
import { ContactTypeTabs } from './_components/contact-type-tabs';

export const metadata: Metadata = {
	title: 'Контакты',
};

export default function ContactsPage() {
	return (
		<>
			<NavBarContainer>
				<div className="flex flex-col">
					<NavBarTopSection>
						<NavBarTopLeft>
							<NavBarTitle>Контакты</NavBarTitle>
						</NavBarTopLeft>
						<NavBarTopRight>
							<CreateContactButton />
						</NavBarTopRight>
					</NavBarTopSection>
					<ContactTypeTabs />
				</div>
			</NavBarContainer>
			<ContactsDataTable />
		</>
	);
}
