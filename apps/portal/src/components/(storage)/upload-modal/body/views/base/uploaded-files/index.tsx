import { Fragment } from 'react';

import { Divider } from '@gravity-ui/uikit';

import type { LocalFile } from '@/components/(storage)/upload-modal/types';

import { UploadModalUploadedFile } from './uploaded-file';

export function UploadModalUploadedFiles({
	uploadedFiles,
}: {
	uploadedFiles: LocalFile[];
}) {
	return (
		<div className="shadow-xs space-y-3 rounded-xl border bg-white p-4">
			{uploadedFiles.map((localFile, index) => (
				<Fragment key={localFile.uid}>
					<UploadModalUploadedFile localFile={localFile} />
					{index !== uploadedFiles.length - 1 && <Divider />}
				</Fragment>
			))}
		</div>
	);
}
