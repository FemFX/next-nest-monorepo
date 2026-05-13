import { Pagination } from '@gravity-ui/uikit';

import { useAgGridContext } from '../../context';

export function DataTablePagination() {
	const { gridRef, page, pageSize, setPage, pageCount } = useAgGridContext();
	const total = pageSize * pageCount;
	return (
		<Pagination
			page={page + 1}
			pageSize={pageSize}
			total={total === 0 ? 1 : total}
			onUpdate={(newPage) =>
				gridRef.current?.api.paginationGoToPage(newPage - 1)
			}
			compact
		/>
	);
}
