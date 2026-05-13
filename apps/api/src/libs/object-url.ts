export function getAvatarUrl(id: string | null | undefined, title: string) {
	return id ? getStorageObjectViewUrl(id) : undefined;
}

export function getStorageObjectViewUrl(id: string) {
	return `/view/${id}`;
}
