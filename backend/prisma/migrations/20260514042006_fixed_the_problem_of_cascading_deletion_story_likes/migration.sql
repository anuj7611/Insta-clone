-- DropForeignKey
ALTER TABLE `storylike` DROP FOREIGN KEY `StoryLike_storyId_fkey`;

-- AlterTable
ALTER TABLE `story` ADD COLUMN `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `deletedAt` DATETIME(3) NULL,
    ADD COLUMN `expiresAt` DATETIME(3) NULL;

-- AddForeignKey
ALTER TABLE `StoryLike` ADD CONSTRAINT `StoryLike_storyId_fkey` FOREIGN KEY (`storyId`) REFERENCES `Story`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
