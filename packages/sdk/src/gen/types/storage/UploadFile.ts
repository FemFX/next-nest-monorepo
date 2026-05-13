export type UploadFile200 = unknown;
export type UploadFileMutationRequest = {
	/**
	 * @description Файл для загрузки в формате binary
	 * @type string, binary
	 */
	file: Blob;
};
export type UploadFileMutationResponse = unknown;
export type UploadFileMutation = {
	Response: UploadFileMutationResponse;
	Request: UploadFileMutationRequest;
};
