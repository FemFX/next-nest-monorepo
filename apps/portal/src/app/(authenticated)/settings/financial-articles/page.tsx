import type { Metadata } from 'next';

import { TransactionCategoriesPageInner } from './_components/inner-v2';

export const metadata: Metadata = {
	title: 'Статьи финансового учета',
};

export default function TransactionCategoriesPage() {
	return <TransactionCategoriesPageInner />;
}
