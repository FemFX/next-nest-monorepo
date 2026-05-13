export async function saveFile(url: string, title: string) {
	const response = await fetch(url);

	if (!response.ok) {
		throw new Error('Не удалось скачать файл');
	}

	const blob = await response.blob();
	const blobUrl = URL.createObjectURL(blob);

	const link = document.createElement('a');
	link.href = blobUrl;
	link.download = title;

	document.body.appendChild(link);
	link.click();

	document.body.removeChild(link);
	URL.revokeObjectURL(blobUrl);
}
