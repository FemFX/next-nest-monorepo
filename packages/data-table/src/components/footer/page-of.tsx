import { Text } from '@gravity-ui/uikit';
import { useAgGridContext } from '../../context';

export function DataTablePageOf() {
	const { page, pageCount } = useAgGridContext();

	return (
		<Text variant="body-1" className="whitespace-pre">
			Страница {page + 1} из {pageCount === 0 ? 1 : pageCount}
		</Text>
	);
}
