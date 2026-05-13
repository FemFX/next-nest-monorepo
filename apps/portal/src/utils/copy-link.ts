import { successToast } from '@/lib/toaster';

export async function copyLink(link: string) {
	await navigator.clipboard.writeText(link);
	successToast('copy-link-success', 'Ссылка скопирована');
}
