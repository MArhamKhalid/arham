-- CreateTable
CREATE TABLE `SiteSettings` (
    `id` INTEGER NOT NULL DEFAULT 1,
    `contactEmail` VARCHAR(191) NULL,
    `resumeLink` VARCHAR(191) NULL,
    `availableForWork` BOOLEAN NOT NULL DEFAULT true,
    `maintenanceMode` BOOLEAN NOT NULL DEFAULT false,
    `socialLinkedin` VARCHAR(191) NULL,
    `socialGithub` VARCHAR(191) NULL,
    `socialInstagram` VARCHAR(191) NULL,
    `socialFacebook` VARCHAR(191) NULL,
    `adminPasswordHash` VARCHAR(191) NULL,
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
