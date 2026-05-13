import { ClipboardButton } from '@gravity-ui/uikit';
import type { DataTableColumnOptionalProps } from '@manage-easy/data-table';
import { BaseColumn } from '@manage-easy/data-table';

export function CadastralNumberColumn({
	value,
}: DataTableColumnOptionalProps<string>) {
	return (
		<BaseColumn
			value={value}
			renderValue={(cadastralNumber) => (
				<>
					<div className="mr-1.5">
						<ClipboardButton size="s" text={cadastralNumber} />
					</div>
					{cadastralNumber}
				</>
			)}
		/>
	);
}
