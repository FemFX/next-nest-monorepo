import { ArrowDownToLine } from '@gravity-ui/icons';
import { Divider, Text, useMobile } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';

import { useUploadManagerUploaderContext } from '@/components/(storage)/upload-modal/contexts/file-uploader-context';
import { useUploadManagerFilesContext } from '@/components/(storage)/upload-modal/contexts/files-context';

import { UploadModalUploadOptions } from './upload-options';
import { UploadModalUploadedFiles } from './uploaded-files';

export function UploadModalBaseView({ multiple }: { multiple: boolean }) {
	const { uploadedFiles } = useUploadManagerFilesContext();
	const { loadingState } = useUploadManagerUploaderContext();
	const isMobile = useMobile();

	return (
		<div className="g-upload-modal-base-view">
			{loadingState === 'idle' && (
				<div className="sticky top-[-20px] z-100 bg-white">
					{uploadedFiles.length === 0 && (
						<div className="relative flex min-h-[240px] w-full items-center justify-center gap-4 rounded-lg border-2 border-dashed border-black/10 transition-all duration-300 hover:border-black/20">
							<div className="md:absolute flex  min-h-[160px] flex-col items-center gap-4 p-[40px]">
								{isMobile ? (
									<div className="select-none text-sm whitespace-pre">
										Выберите способ загрузки
									</div>
								) : (
									<>
										<ArrowDownToLine className="size-8" strokeWidth={1.5} />
										<div className="select-none text-center text-sm">
											<span className="font-semibold">Перетащите</span> файл
											{multiple ? 'ы' : ''} сюда или загрузите&nbsp;
											{multiple ? 'их' : 'его'} через
										</div>
									</>
								)}

								<UploadModalUploadOptions />
							</div>
						</div>
					)}
					{multiple && uploadedFiles.length !== 0 && (
						<div className="relative flex min-h-[120px] w-full items-center justify-center gap-4 rounded-lg border-2 border-dashed border-black/10 transition-all duration-300 hover:border-black/20">
							<div className="md:absolute flex min-h-[80px] items-center justify-center gap-4 p-[20px]">
								{!isMobile && (
									<div className="select-none text-sm">
										<span className="font-semibold">Перетащите</span> файл
										{multiple ? 'ы' : ''} или загрузите через
									</div>
								)}

								<UploadModalUploadOptions small={isMobile} />
							</div>
						</div>
					)}

					{uploadedFiles.length > 0 && multiple && (
						<>
							<div className="py-[16px]">
								<Text variant="subheader-2">Загруженные файлы</Text>
							</div>
							<Divider />
						</>
					)}
				</div>
			)}
			{uploadedFiles.length > 0 && (
				<div
					className={cn({
						'pt-[16px]': loadingState === 'idle' && multiple,
					})}
				>
					<UploadModalUploadedFiles uploadedFiles={uploadedFiles} />
				</div>
			)}
		</div>
	);
}
