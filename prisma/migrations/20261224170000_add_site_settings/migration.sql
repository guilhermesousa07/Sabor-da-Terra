CREATE TABLE `SiteSetting` (
  `id` INTEGER NOT NULL AUTO_INCREMENT,
  `key` VARCHAR(80) NOT NULL,
  `value` TEXT NOT NULL,
  UNIQUE INDEX `SiteSetting_key_key`(`key`),
  PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

INSERT INTO `SiteSetting` (`key`, `value`) VALUES
('priceP', '20'),
('priceM', '25'),
('priceG', '30');
