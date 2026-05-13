-- AlterTable
ALTER TABLE "peer_participants" ADD COLUMN     "last_read_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
