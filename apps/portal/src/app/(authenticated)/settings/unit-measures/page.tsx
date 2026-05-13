import { UnitMeasuresDataTable } from '@/app-configuration/data-tables/unit-measures';
import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Справочник единиц измерения',
};

export default async function UnitMeasuresPage() {
	return <UnitMeasuresDataTable />;
}
