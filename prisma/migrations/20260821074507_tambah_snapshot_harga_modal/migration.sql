/*
  Warnings:

  - You are about to drop the column `hargaModalSnaoshoot` on the `penjualanitem` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `penjualanitem` DROP COLUMN `hargaModalSnaoshoot`,
    ADD COLUMN `hargaModalSnapshot` INTEGER NULL;
