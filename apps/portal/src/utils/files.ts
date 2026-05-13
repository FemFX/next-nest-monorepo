// Polyfill for Safari: `File` is not available in web worker
if (typeof File === 'undefined') {
	self.File = class extends Blob {
		name: string;

		constructor(
			fileBits: BlobPart[],
			fileName: string,
			options?: FilePropertyBag,
		) {
			if (options) {
				const { type, ...rest } = options;
				super(fileBits, { type });
				Object.assign(this, rest);
			} else {
				super(fileBits);
			}

			this.name = fileName;
		}
	} as typeof File;
}

export function blobToDataUri(blob: Blob): Promise<string> {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();

		reader.onload = (e: ProgressEvent<FileReader>) => {
			const { result } = e.target || {};
			if (typeof result === 'string') {
				resolve(result);
			}

			reject(new Error('Failed to read blob'));
		};

		reader.onerror = reject;
		reader.readAsDataURL(blob);
	});
}

export function blobToFile(blob: Blob, fileName: string) {
	return new File([blob], fileName, {
		lastModified: Date.now(),
		type: blob.type,
	});
}
