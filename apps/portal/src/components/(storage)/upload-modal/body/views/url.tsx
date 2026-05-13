import { type AxiosResponse, axios } from '@manage-easy/sdk';
import mime from 'mime-types';
import { useCallback, useState } from 'react';

import { useUploadManagerFilesContext } from '@/components/(storage)/upload-modal/contexts/files-context';
import { useUploadManagerViewContext } from '@/components/(storage)/upload-modal/contexts/view-context';
import { errorToast } from '@/lib/toaster';
import { Button, TextInput } from '@gravity-ui/uikit';

const isValidUrl = (url: string) => {
	try {
		const parsed = new URL(url);
		return parsed.protocol === 'http:' || parsed.protocol === 'https:';
	} catch (e) {
		return false;
	}
};

const getFileNameAndExtension = (
	url: string,
	headers: AxiosResponse['headers'],
) => {
	let fileName = 'downloaded_file';
	let fileExtension = 'file';

	const contentDisposition = headers['content-disposition'];
	if (contentDisposition) {
		const fileNameMatch = contentDisposition.match(
			/filename\*=UTF-8''(.+)|filename="(.+)"/,
		);
		if (fileNameMatch) {
			fileName = decodeURIComponent(fileNameMatch[1] || fileNameMatch[2]);
		}
	} else {
		try {
			const urlObj = new URL(url);
			const pathname = urlObj.pathname;
			const lastSegment = pathname.substring(pathname.lastIndexOf('/') + 1);
			if (lastSegment) {
				fileName = lastSegment;
			}
		} catch (e) {
			// default
		}
	}

	const mimeType = headers['content-type'];
	if (mimeType) {
		const ext = mime.extension(mimeType);
		if (ext) {
			fileExtension = ext;
		}
	}

	if (!fileName.includes('.') && fileExtension !== 'file') {
		fileName = `${fileName}.${fileExtension}`;
	}

	fileName = fileName.replace(/[^a-zA-Z0-9.\-_]/g, '_');

	return { fileName, fileExtension };
};

export function UploadModalByUrlView() {
	const { onFileUpload } = useUploadManagerFilesContext();
	const { onReturnToBaseView } = useUploadManagerViewContext();
	const [fileUrl, setFileUrl] = useState('');
	const [isLoading, setIsLoading] = useState(false);
	const [progress, setProgress] = useState(0);

	const handleUrlUpload = useCallback(async () => {
		if (!fileUrl) {
			errorToast('empty-url', 'Пожалуйста, введите URL файла.');
			return;
		}

		if (!isValidUrl(fileUrl)) {
			errorToast(
				'invalid-url',
				'Пожалуйста, введите корректный URL (http или https).',
			);
			return;
		}

		try {
			setIsLoading(true);
			setProgress(0);

			const response = await axios.get(fileUrl, {
				responseType: 'blob',
				onDownloadProgress: (progressEvent) => {
					const percentCompleted = Math.round(
						(progressEvent.loaded * 100) / (progressEvent.total ?? 1),
					);
					setProgress(percentCompleted);
				},
			});

			const blob = response.data;

			const { fileName } = getFileNameAndExtension(fileUrl, response.headers);

			let lastModified = Date.now();
			if (response.headers['last-modified']) {
				const lm = new Date(response.headers['last-modified']);
				if (!Number.isNaN(lm.getTime())) {
					lastModified = lm.getTime();
				}
			}

			const file = new File([blob], fileName, {
				type: blob.type,
				lastModified,
			});

			onFileUpload(file);
			onReturnToBaseView();
		} catch (error) {
			if (axios.isAxiosError(error)) {
				errorToast('invalid-upload-file-by-url', 'Не удалось скачать файл.');
			} else {
				errorToast('unexpected-error', 'Произошла непредвиденная ошибка.');
			}
		} finally {
			setIsLoading(false);
			setProgress(0);
		}
	}, [fileUrl, onFileUpload, onReturnToBaseView]);

	return (
		<>
			<div className="g-upload-dialog-body">
				<TextInput
					size="l"
					placeholder="Введите URL файла"
					value={fileUrl}
					onChange={(e) => setFileUrl(e.target.value)}
					disabled={isLoading}
					className="w-full"
				/>
			</div>
			<div className="g-upload-dialog-divider" />
			<div className="g-upload-dialog-footer">
				<div className="g-upload-dialog-footer__children" />
				<div className="g-upload-dialog-footer__bts-wrapper">
					<div className="g-upload-dialog-footer__button g-upload-dialog-footer_action_cancel" />
					<div className="g-upload-dialog-footer__button g-upload-dialog-footer__button_action_apply">
						<Button
							type="button"
							view="action"
							size="l"
							width="max"
							className="g-upload-dialog-footer__button-apply"
							disabled={!isValidUrl(fileUrl)}
							onClick={handleUrlUpload}
							loading={isLoading}
						>
							{isLoading ? `Загрузка: ${progress}%` : 'Скачать файл по ссылке'}
						</Button>
					</div>
				</div>
			</div>
		</>
	);
}
