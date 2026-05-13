import { useMobile } from '@gravity-ui/uikit';

import { DataTablePageOf } from './page-of';
import { DataTablePageSizeSelect } from './page-size-select';
import { DataTablePagination } from './pagination';
import './styles.scss';
import { ReactNode } from 'react';

export function DataTableFooter({ footerSlot }: { footerSlot?: ReactNode }) {
	const isMobile = useMobile();
	return (
		<div className="g-data-table__footer max-md:!justify-center max-md:!px-[16px] max-md:!py-[12px]">
			{!isMobile ? (
				<>
					<div className="g-data-table__section g-data-table__section--left">
						<DataTablePageOf />
						<DataTablePageSizeSelect />
						{footerSlot}
					</div>
					<div className="g-data-table__section g-data-table__section--right">
						<DataTablePagination />
					</div>
				</>
			) : (
				<DataTablePagination />
			)}
		</div>
	);
}
