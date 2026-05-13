import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DownloadAttachmentsAsZipQueryParams,
	DownloadAttachmentsAsZipQueryResponse,
} from '../../../types/attachments/DownloadAttachmentsAsZip';

/**
 * @summary Скачать в zip
 * @link /api/attachments/download-zip
 */
export async function downloadAttachmentsAsZip(
	params?: DownloadAttachmentsAsZipQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DownloadAttachmentsAsZipQueryResponse>> {
	const res = await client<DownloadAttachmentsAsZipQueryResponse>({
		method: 'get',
		url: '/api/attachments/download-zip',
		params,
		...options,
	});
	return res;
}
