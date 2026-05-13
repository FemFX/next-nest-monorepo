import { env } from '@/lib/env';
import axiosClient from '@manage-easy/sdk/client';

export async function downloadZip({
	apiUrl,
	params = {},
	signal,
}: {
	apiUrl: string;
	params?: Record<string, unknown>;
	signal?: AbortSignal;
}): Promise<void> {
	try {
		const response = await axiosClient<Blob>({
			url: `${env.NEXT_PUBLIC_API_URL}/api/${apiUrl}`,
			method: 'get',
			params,
			responseType: 'blob',
			timeout: 50000,
			signal,
		});

		const url = window.URL.createObjectURL(new Blob([response.data]));
		const link = document.createElement('a');
		link.href = url;
		link.setAttribute('download', 'archive.zip');
		document.body.appendChild(link);
		link.click();
		link.remove();
	} catch (error) {
		console.error('Ошибка при загрузке:', error);
	}
}
