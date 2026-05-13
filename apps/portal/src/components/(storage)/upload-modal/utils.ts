import { StorageObjectEntity } from '@manage-easy/sdk/types';

export function generateLocalFileUid(file: File) {
	const baseName = file.name.substring(0, file.name.lastIndexOf('.'));
	const transliteratedName = cyrillicToTranslit(baseName);
	const encodedName = encodeURIComponent(transliteratedName);
	const extension = file.name.split('.').pop();
	return `${encodedName}-${file.size}-${file.lastModified}-${Date.now()}.${extension}`;
}

function cyrillicToTranslit(text: string) {
	const dictionary: Record<string, string> = {
		а: 'a',
		б: 'b',
		в: 'v',
		г: 'g',
		д: 'd',
		е: 'e',
		ё: 'yo',
		ж: 'zh',
		з: 'z',
		и: 'i',
		й: 'j',
		к: 'k',
		л: 'l',
		м: 'm',
		н: 'n',
		о: 'o',
		п: 'p',
		р: 'r',
		с: 's',
		т: 't',
		у: 'u',
		ф: 'f',
		х: 'h',
		ц: 'ts',
		ч: 'ch',
		ш: 'sh',
		щ: 'sch',
		ъ: '',
		ы: 'y',
		ь: '',
		э: 'e',
		ю: 'yu',
		я: 'ya',
	};

	return text
		.split('')
		.map((char) => dictionary[char.toLowerCase()] || char)
		.join('');
}

export function shortenFilename(
	name: string | undefined,
	begin: number,
	end: number,
) {
	if (typeof name !== 'string') {
		return '';
	}

	if (name.length <= begin + end) {
		return name;
	}

	return `${name.slice(0, begin)}…${name.slice(-1 * end)}`;
}
export function toStorageObjectFileExtended(
	storageObject: StorageObjectEntity,
): File {
	const objectBuffer = Buffer.from(storageObject.hash, 'hex');

	const uint8Array = new Uint8Array(objectBuffer);
	// const blob = new Blob([uint8Array], { type: storageObject.mimeType });
	const paddedArray = new Uint8Array(Number(storageObject.size));
	paddedArray.set(uint8Array);
	return new File([paddedArray], storageObject.originalFilename, {
		type: storageObject.mimeType,
		lastModified: new Date(storageObject.uploadedAt).getTime(),
	});
}
