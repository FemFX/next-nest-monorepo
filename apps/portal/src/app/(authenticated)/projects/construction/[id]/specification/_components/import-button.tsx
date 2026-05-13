'use client';

import { UploadButton } from '@/components/(storage)/upload-button';
import { ArrowDownToSquare } from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';
import { useImportSpecification } from '@manage-easy/sdk/hooks/projectSpecificationLines';

export function SpecificationImportButton({
	projectId,
}: { projectId: number }) {
	const { mutateAsync: importSpecification, isPending } =
		useImportSpecification();

	return (
		<UploadButton
			showIcon={false}
			loading={isPending}
			options={{
				accept: {
					'application/msword': ['.doc'],
					'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
						['.docx'],
				},
			}}
			view="outlined-action"
			onSuccess={async (objects) => {
				const storageObjectId = objects[0].id;
				await importSpecification({
					projectId,
					params: { storageObjectId },
				});
			}}
		>
			<Icon data={ArrowDownToSquare} />
			Импорт
		</UploadButton>
	);
}
