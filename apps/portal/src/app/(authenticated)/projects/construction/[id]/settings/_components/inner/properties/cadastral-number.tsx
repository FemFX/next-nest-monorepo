import { ClipboardButton } from '@gravity-ui/uikit';
import { EmptyColumnSymbol } from '@manage-easy/data-table';
import type { ProjectEntity } from '@manage-easy/sdk/types';

export function ProjectCadastralNumberProperty({
	cadastralNumber,
}: {
	cadastralNumber: ProjectEntity['cadastralNumber'];
}) {
	if (!cadastralNumber) {
		return EmptyColumnSymbol;
	}

	return (
		<div className="flex items-center">
			<div className="mr-1.5">
				<ClipboardButton size="s" text={cadastralNumber} />
			</div>
			{cadastralNumber}
		</div>
	);
}
