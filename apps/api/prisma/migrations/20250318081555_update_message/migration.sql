-- AlterEnum
ALTER TYPE "attachmentable_entity" ADD VALUE 'message';

-- AlterTable
ALTER TABLE "attachments" ADD COLUMN     "message_id" INTEGER;

-- AlterTable
ALTER TABLE "messages" ADD COLUMN     "reply_to_id" INTEGER;

-- AddForeignKey
ALTER TABLE "attachments" ADD CONSTRAINT "attachments_message_id_fkey" FOREIGN KEY ("message_id") REFERENCES "messages"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "messages" ADD CONSTRAINT "messages_reply_to_id_fkey" FOREIGN KEY ("reply_to_id") REFERENCES "messages"("id") ON DELETE SET NULL ON UPDATE CASCADE;
