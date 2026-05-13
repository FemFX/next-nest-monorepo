-- AlterTable
ALTER TABLE "peer_participants" ADD COLUMN     "is_archived" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "is_pinned" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "peers" ADD COLUMN     "is_archived" BOOLEAN NOT NULL DEFAULT false;
