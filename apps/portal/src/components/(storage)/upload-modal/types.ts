import type { StorageObjectEntity } from '@manage-easy/sdk/types';

export enum UploadModalView {
	Base = 'base',
	Camera = 'camera',
	Url = 'url',
	Storage = 'storage',
}

export type LocalFile = {
	uid: string;
	uploadStatus: 'idle' | 'uploading' | 'success' | 'error';
	uploadProgress: number;
	object?: StorageObjectEntity;
	file: File;
};
