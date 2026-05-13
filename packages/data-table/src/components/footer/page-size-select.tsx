import { Select } from '@gravity-ui/uikit';
import { pageSizes } from '../../constants/page-sizes';
import { useAgGridContext } from '../../context';

export function DataTablePageSizeSelect() {
	const { pageSize, setPageSize } = useAgGridContext();

	return (
		<div style={{ minWidth: '75px' }}>
			<Select
				value={[pageSize.toString()]}
				options={pageSizes.map((e) => ({
					value: e.toString(),
					content: e.toString(),
				}))}
				onUpdate={(value) => {
					if (value.length > 0) {
						setPageSize(Number(value[0]));
					}
				}}
			/>
		</div>
	);
}
