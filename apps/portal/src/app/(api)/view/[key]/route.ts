import { env } from '@/lib/env';
import { GetObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { storageObjectsService } from '@manage-easy/sdk/axios';

type Params = Promise<{ key: string }>;

const s3Client = new S3Client({
	region: env.S3_REGION,
	endpoint: env.S3_ENDPOINT,
	credentials: {
		accessKeyId: env.S3_ACCESS_KEY_ID,
		secretAccessKey: env.S3_SECRET_ACCESS_KEY,
	},
});

export async function GET(req: Request, { params }: { params: Params }) {
	try {
		const { key } = await params;

		const tag = `W/"file-id-${key}"`;

		if (req.headers.get('if-none-match') === tag) {
			return new Response(undefined, { status: 304 });
		}

		const s3Object = await getFile(key);
		if (!s3Object.Body) {
			return Response.json({ message: 'Item not found' }, { status: 404 });
		}

		const file = await storageObjectsService
			.getStorageObject(key)
			.then((e) => e.data)
			.catch(() => null);
		if (!file) {
			return Response.json({ message: 'Item not found' }, { status: 404 });
		}
		const safeFilename = encodeURIComponent(file.originalFilename);
		const contentType = file.mimeType;
		const contentDisposition = `${file.mimeType.startsWith('image') ? 'inline' : 'attachment'}; filename="${safeFilename}"`;

		return new Response(s3Object.Body.transformToWebStream(), {
			headers: {
				'Content-Disposition': contentDisposition,
				'Content-Type': contentType,
				ETag: tag,
				'Cache-Control': 'public, max-age=3600',
			},
		});
	} catch (e) {
		console.error(e);
		return new Response('Internal Server Error', { status: 500 });
	}
}

async function getFile(key: string) {
	const getObjectCommand = new GetObjectCommand({
		Bucket: env.S3_BUCKET,
		Key: key,
	});
	return s3Client.send(getObjectCommand);
}
