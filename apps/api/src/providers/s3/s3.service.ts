import { createHash } from 'node:crypto';
import { Readable } from 'node:stream';
import {
	CompleteMultipartUploadCommand,
	type CompletedPart,
	CreateMultipartUploadCommand,
	GetObjectCommand,
	HeadObjectCommand,
	S3Client,
	UploadPartCommand,
} from '@aws-sdk/client-s3';
import { Upload } from '@aws-sdk/lib-storage';
import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { createId as cuid } from '@paralleldrive/cuid2';
import { StorageObject } from '@prisma/client';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { getFileMetadata } from '../../modules/v2/(storage)/storage/lib/metadata/file';
import { checkSvgForMaliciousContent } from '../../modules/v2/(storage)/storage/lib/svg/malicious-content';
import { validateSvg } from '../../modules/v2/(storage)/storage/lib/svg/validation';
import { generateThumbnail } from '../../modules/v2/(storage)/storage/lib/thumbnail';
import { checkFileForViruses } from '../../modules/v2/(storage)/storage/lib/viruse-check';
import { ConfigService } from '../config/config.service';
import type { EnhancedPrismaClient } from '../prisma/prisma';

@Injectable()
export class S3Service {
	private readonly s3Client: S3Client;
	private readonly bucketName: string;

	constructor(
		private readonly configService: ConfigService,
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {
		this.bucketName = configService.s3.bucket;
		this.s3Client = new S3Client({
			region: configService.s3.region,
			endpoint: configService.s3.endpoint,
			credentials: {
				accessKeyId: configService.s3.accessKeyId,
				secretAccessKey: configService.s3.accessKey,
			},
		});
	}

	async getFile(key: string) {
		const getObjectCommand = new GetObjectCommand({
			Bucket: this.bucketName,
			Key: key,
		});
		return this.s3Client.send(getObjectCommand);
	}

	async uploadStorageObject(file: {
		mimetype: string;
		buffer: Buffer;
		originalname: string;
		size: number;
	}): Promise<StorageObject> {
		const hash = calculateHash(file.buffer);

		const existingFile = await this.prismaService.storageObject.findUnique({
			where: { hash },
		});
		if (existingFile) {
			return existingFile;
		}

		const [validateSvgResult, maliciousSvgCheckResult, virusesCheckResult] =
			await Promise.all([
				validateSvg(file.buffer, file.mimetype),
				checkSvgForMaliciousContent(file.buffer, file.mimetype),
				checkFileForViruses(file.buffer),
			]);
		if (!validateSvgResult) {
			throw new BadRequestException(
				'SVG validation failed: Failed to parse the document.',
			);
		}
		if (maliciousSvgCheckResult.success === false) {
			throw new BadRequestException(
				`SVG contains malicious content: ${maliciousSvgCheckResult.tag} tags are not allowed.`,
			);
		}
		if (virusesCheckResult.isInfected) {
			throw new BadRequestException(
				`The file is infected by ${virusesCheckResult.infectedBy} virus.`,
			);
		}

		// const name = Buffer.from(file.originalname, 'utf-8').toString('utf-8');
		const name = Buffer.from(file.originalname, 'latin1').toString('utf8');

		const extension = getExtension(name);
		const key = cuid();

		const [contentInfo, thumbnail] = await Promise.all([
			getFileMetadata(file),
			generateThumbnail(file),
			this.uploadFile(file, key),
		]);
		if (thumbnail) {
			await this.uploadFile(thumbnail, `thumbnails/${key}`);
		}

		return this.prismaService.storageObject.create({
			data: {
				id: key,
				size: file.size,
				hash,
				originalFilename: name,
				mimeType: file.mimetype,
				metadata: { create: contentInfo },
				extension,
				hasThumbnail: !!thumbnail,
			},
		});
	}

	async uploadFile(
		file: {
			buffer: Buffer;
			mimetype: string;
			size: number;
		},
		key: string,
	) {
		if (file.size <= 200 * 1024 * 1024) {
			// 200 MB limit
			await this.uploadSmallFile(file.buffer, key, file.mimetype);
		} else {
			await this.uploadBigFile(file.buffer, key, file.mimetype, file.size);
		}
	}

	async uploadSmallFile(buffer: Buffer, key: string, mimeType: string) {
		const upload = new Upload({
			client: this.s3Client,
			params: {
				Bucket: this.bucketName,
				Key: key,
				Body: buffer,
				ContentType: mimeType,
			},
		});
		await upload.done();
	}

	async uploadBigFile(
		buffer: Buffer,
		key: string,
		mimeType: string,
		size: number,
	) {
		const stream = new Readable();
		stream.push(buffer);
		stream.push(null);

		const { UploadId } = await this.createMultipartUpload(key, mimeType);
		if (!UploadId) {
			throw new Error('Failed to create multipart upload');
		}

		const parts: { ETag?: string; PartNumber: number }[] = [];
		let partNumber = 1;

		const chunkSize = Math.max(Math.ceil(size / 10000), 100 * 1024 * 1024);

		for (let start = 0; start < size; start += chunkSize) {
			const end = Math.min(start + chunkSize, size);
			const chunk = buffer.subarray(start, end);
			const { ETag } = await this.uploadPart(UploadId, key, partNumber, chunk);
			parts.push({ ETag, PartNumber: partNumber });
			partNumber++;
		}

		await this.completeMultipartUpload(UploadId, key, parts);
	}

	async getFileMetadata(key: string) {
		const command = new HeadObjectCommand({
			Bucket: this.bucketName,
			Key: key,
		});
		const metadata = await this.s3Client.send(command);

		const getObjectCommand = new GetObjectCommand({
			Bucket: this.bucketName,
			Key: key,
		});

		const fileData = await this.s3Client.send(getObjectCommand);

		return {
			Metadata: metadata.Metadata,
			ContentLength: metadata.ContentLength,
			ContentType: metadata.ContentType,
			Body: fileData.Body,
		};
	}

	async createMultipartUpload(key: string, mimeType: string) {
		const command = new CreateMultipartUploadCommand({
			Bucket: this.bucketName,
			Key: key,
			ContentType: mimeType,
		});
		return this.s3Client.send(command);
	}

	async uploadPart(
		uploadId: string,
		key: string,
		partNumber: number,
		body: Buffer,
	) {
		const command = new UploadPartCommand({
			Bucket: this.bucketName,
			Key: key,
			PartNumber: partNumber,
			UploadId: uploadId,
			Body: body,
		});
		return this.s3Client.send(command);
	}

	async completeMultipartUpload(
		uploadId: string,
		key: string,
		parts: CompletedPart[],
	) {
		const command = new CompleteMultipartUploadCommand({
			Bucket: this.bucketName,
			Key: key,
			UploadId: uploadId,
			MultipartUpload: {
				Parts: parts,
			},
		});
		return this.s3Client.send(command);
	}
}

function getExtension(filename: string) {
	const i = filename.lastIndexOf('.');
	return i < 0 ? '' : filename.substr(i);
}

export function calculateHash(buffer: Buffer) {
	const hash = createHash('sha256');

	const chunkSize = 1024 * 1024 * 1024;
	const chunks = Math.ceil(buffer.length / chunkSize);

	for (let i = 0; i < chunks; i++) {
		hash.update(
			new Uint8Array(buffer.subarray(i * chunkSize, (i + 1) * chunkSize)),
		);
	}

	return hash.digest('hex');
}
