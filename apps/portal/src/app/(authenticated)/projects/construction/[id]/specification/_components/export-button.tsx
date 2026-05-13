'use client';

import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';
import { saveFile } from '@/utils/save-file';
import { ArrowUpFromSquare } from '@gravity-ui/icons';
import { Button, Icon } from '@gravity-ui/uikit';
import { useExportSpecification } from '@manage-easy/sdk/hooks/projectSpecificationLines';

export function SpecificationExportButton({
	projectId,
}: { projectId: number }) {
	const { mutateAsync: exportSpecification, isPending } =
		useExportSpecification();

	return (
		<Button
			view="outlined-action"
			size="l"
			loading={isPending}
			onClick={async () => {
				const data = await exportSpecification({ projectId });
				await saveFile(getStorageObjectViewUrl(data.id), data.originalFilename);
			}}
		>
			<Icon data={ArrowUpFromSquare} />
			Экспорт
		</Button>
	);
}
