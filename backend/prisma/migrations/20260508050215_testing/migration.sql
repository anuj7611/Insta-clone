/*
  Warnings:

  - You are about to drop the column `Url` on the `postcontent` table. All the data in the column will be lost.
  - You are about to drop the column `cratedAt` on the `user` table. All the data in the column will be lost.
  - The primary key for the `userfollowing` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `seldId` on the `userfollowing` table. All the data in the column will be lost.
  - You are about to drop the column `updateAt` on the `userforgotpasswordsession` table. All the data in the column will be lost.
  - Added the required column `url` to the `PostContent` table without a default value. This is not possible if the table is not empty.
  - Added the required column `selfId` to the `UserFollowing` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `UserForgotPasswordSession` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `userfollowing` DROP FOREIGN KEY `UserFollowing_seldId_fkey`;

-- AlterTable
ALTER TABLE `postcontent` DROP COLUMN `Url`,
    ADD COLUMN `url` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `user` DROP COLUMN `cratedAt`,
    ADD COLUMN `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3);

-- AlterTable
ALTER TABLE `userfollowing` DROP PRIMARY KEY,
    DROP COLUMN `seldId`,
    ADD COLUMN `selfId` INTEGER NOT NULL,
    ADD PRIMARY KEY (`selfId`, `recipientId`);

-- AlterTable
ALTER TABLE `userforgotpasswordsession` DROP COLUMN `updateAt`,
    ADD COLUMN `updatedAt` DATETIME(3) NOT NULL;

-- AddForeignKey
ALTER TABLE `UserFollowing` ADD CONSTRAINT `UserFollowing_selfId_fkey` FOREIGN KEY (`selfId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
