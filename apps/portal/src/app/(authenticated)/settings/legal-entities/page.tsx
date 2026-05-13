import { CompaniesDataTable } from '@/app-configuration/data-tables/companies';
import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Реквизиты юр. лиц компании',
};

export default function CompaniesPage() {
	return <CompaniesDataTable />;
}
