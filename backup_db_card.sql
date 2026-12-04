-- MySQL dump 10.13  Distrib 8.0.46, for Linux (x86_64)
--
-- Host: localhost    Database: db_card
-- ------------------------------------------------------
-- Server version	8.0.46-0ubuntu0.24.04.5

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `tbl_jenis_produk`
--

DROP TABLE IF EXISTS `tbl_jenis_produk`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tbl_jenis_produk` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nama` varchar(45) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tbl_jenis_produk`
--

LOCK TABLES `tbl_jenis_produk` WRITE;
/*!40000 ALTER TABLE `tbl_jenis_produk` DISABLE KEYS */;
INSERT INTO `tbl_jenis_produk` VALUES (1,'elektronik'),(2,'furniture'),(3,'makanan'),(4,'minuman'),(5,'komputer'),(6,'alat tulis');
/*!40000 ALTER TABLE `tbl_jenis_produk` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tbl_kartu`
--

DROP TABLE IF EXISTS `tbl_kartu`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tbl_kartu` (
  `id` int NOT NULL AUTO_INCREMENT,
  `kode` varchar(4) DEFAULT NULL,
  `nama` varchar(30) DEFAULT NULL,
  `diskon` double DEFAULT '0',
  `iuran` double DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tbl_kartu`
--

LOCK TABLES `tbl_kartu` WRITE;
/*!40000 ALTER TABLE `tbl_kartu` DISABLE KEYS */;
INSERT INTO `tbl_kartu` VALUES (1,'GOLD','Gold utama',0.05,100000),(2,'PLAT','Platinum Jaya',0.1,150000),(3,'SLV','Silver',0.025,50000),(4,'NO','Non Member',0,0);
/*!40000 ALTER TABLE `tbl_kartu` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tbl_pelanggan`
--

DROP TABLE IF EXISTS `tbl_pelanggan`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tbl_pelanggan` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nama` varchar(40) NOT NULL,
  `gender` char(1) DEFAULT NULL,
  `no_hp` varchar(20) NOT NULL,
  `alamat` text,
  `tgl_lahir` date DEFAULT NULL,
  `kartu_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `kartu_id` (`kartu_id`),
  CONSTRAINT `tbl_pelanggan_ibfk_1` FOREIGN KEY (`kartu_id`) REFERENCES `tbl_kartu` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tbl_pelanggan`
--

LOCK TABLES `tbl_pelanggan` WRITE;
/*!40000 ALTER TABLE `tbl_pelanggan` DISABLE KEYS */;
INSERT INTO `tbl_pelanggan` VALUES (1,'Sri Alisa Cahyanai','p','083894728556','Jakarta','1985-04-02',4),(2,'Siti Maesaroh','P','085749375017','Bandung','1988-12-15',1),(3,'Asep Suheru','L','083847104925','Sukabumi','1992-04-25',3),(4,'Ahmad Hasan','L','083847104925','Sukabumi','2000-10-20',3),(5,'Budiansyah','L','08385790516','Surabaya','1999-08-17',1),(6,'Bella Christine','P','08572839584','Jakarta','2001-03-20',2),(7,'Candra Liow','L','0895839501659','Bandung','1995-11-07',2),(8,'Muhammad Daud Yusuf','L','083849501957','Banten','1998-06-13',4),(9,'Erina Ratna','P','085693056917','Tasikmalaya','1992-09-17',3),(10,'Raffi Ahmad','L','085302948510','Bandung','1987-10-25',2),(14,'ucup','L','08559382384','Depok','2025-08-12',4);
/*!40000 ALTER TABLE `tbl_pelanggan` ENABLE KEYS */;
UNLOCK TABLES;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `after_insert_pelanggan` AFTER INSERT ON `tbl_pelanggan` FOR EACH ROW INSERT INTO tbl_pelanggan_audit 
SET action = 'insert', id_pelanggan = NEW.id, nama = NEW.nama, changedate = NOW() */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `before_pelanggan_audit` BEFORE UPDATE ON `tbl_pelanggan` FOR EACH ROW INSERT INTO tbl_pelanggan_audit
SET action = 'update', id_pelanggan = OLD.id, nama = OLD.nama, changedate = NOW() */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `after_delete_pelanggan` AFTER DELETE ON `tbl_pelanggan` FOR EACH ROW INSERT INTO tbl_pelanggan_audit 
SET action = 'delete', id_pelanggan = OLD.id, nama = OLD.nama, changedate = NOW() */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `tbl_pelanggan_audit`
--

DROP TABLE IF EXISTS `tbl_pelanggan_audit`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tbl_pelanggan_audit` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nama` varchar(45) NOT NULL,
  `id_pelanggan` int DEFAULT NULL,
  `changedate` datetime DEFAULT CURRENT_TIMESTAMP,
  `action` varchar(50) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tbl_pelanggan_audit`
--

LOCK TABLES `tbl_pelanggan_audit` WRITE;
/*!40000 ALTER TABLE `tbl_pelanggan_audit` DISABLE KEYS */;
/*!40000 ALTER TABLE `tbl_pelanggan_audit` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tbl_pesan`
--

DROP TABLE IF EXISTS `tbl_pesan`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tbl_pesan` (
  `id` int NOT NULL AUTO_INCREMENT,
  `message` varchar(255) NOT NULL,
  `created_at` datetime NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tbl_pesan`
--

LOCK TABLES `tbl_pesan` WRITE;
/*!40000 ALTER TABLE `tbl_pesan` DISABLE KEYS */;
INSERT INTO `tbl_pesan` VALUES (1,'Test MySQL Event 1','2026-11-16 10:08:14'),(2,'Test MySQL Event 2','2026-11-16 10:14:04'),(3,'Test MySQL Event 2','2026-11-16 10:26:41'),(4,'Test MySQL Event 2','2026-11-16 10:27:59'),(5,'Test MySQL Event 2','2026-11-16 10:32:06'),(6,'Test MySQL Event 2','2026-11-16 10:37:33'),(7,'Test MySQL Event 2','2026-11-16 10:38:09'),(8,'Log otomatis: Sistem berjalan normal','2026-11-16 10:41:56'),(9,'Log otomatis: Sistem berjalan normal','2026-11-16 10:42:56'),(10,'Log otomatis: Sistem berjalan normal','2026-11-16 10:43:56'),(11,'Log otomatis: Sistem berjalan normal','2026-11-16 10:44:56'),(12,'Log otomatis: Sistem berjalan normal','2026-11-16 10:45:56');
/*!40000 ALTER TABLE `tbl_pesan` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tbl_pesanan`
--

DROP TABLE IF EXISTS `tbl_pesanan`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tbl_pesanan` (
  `id` int NOT NULL AUTO_INCREMENT,
  `tanggal` date DEFAULT NULL,
  `total` int DEFAULT NULL,
  `pelanggan_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `pelanggan_id` (`pelanggan_id`),
  CONSTRAINT `tbl_pesanan_ibfk_1` FOREIGN KEY (`pelanggan_id`) REFERENCES `tbl_pelanggan` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tbl_pesanan`
--

LOCK TABLES `tbl_pesanan` WRITE;
/*!40000 ALTER TABLE `tbl_pesanan` DISABLE KEYS */;
INSERT INTO `tbl_pesanan` VALUES (1,'2026-04-14',70000,2),(2,'2026-05-10',20000,8),(3,'2026-05-18',15000,4),(4,'2026-06-01',25000,6),(5,'2026-07-11',12000,5);
/*!40000 ALTER TABLE `tbl_pesanan` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tbl_pesanan_item`
--

DROP TABLE IF EXISTS `tbl_pesanan_item`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tbl_pesanan_item` (
  `id` int NOT NULL AUTO_INCREMENT,
  `barang_id` int DEFAULT NULL,
  `pesenan_id` int DEFAULT NULL,
  `qty` int DEFAULT NULL,
  `harga` double DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `barang_id` (`barang_id`),
  KEY `pesenan_id` (`pesenan_id`),
  CONSTRAINT `tbl_pesanan_item_ibfk_1` FOREIGN KEY (`barang_id`) REFERENCES `tbl_produk` (`id`),
  CONSTRAINT `tbl_pesanan_item_ibfk_2` FOREIGN KEY (`pesenan_id`) REFERENCES `tbl_pesanan` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tbl_pesanan_item`
--

LOCK TABLES `tbl_pesanan_item` WRITE;
/*!40000 ALTER TABLE `tbl_pesanan_item` DISABLE KEYS */;
INSERT INTO `tbl_pesanan_item` VALUES (2,2,1,1,25000),(3,3,2,3,10000),(4,4,2,2,35000),(5,5,3,1,50000),(6,5,5,5,50000),(7,1,1,2,15000),(8,1,1,2,15000);
/*!40000 ALTER TABLE `tbl_pesanan_item` ENABLE KEYS */;
UNLOCK TABLES;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `after_pesanan_items_insert` AFTER INSERT ON `tbl_pesanan_item` FOR EACH ROW UPDATE tbl_pesanan
SET total = total + (NEW.qty * NEW.harga)
WHERE id = NEW.pesenan_id */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trig_kurangi_stok` AFTER INSERT ON `tbl_pesanan_item` FOR EACH ROW CALL kurangi_stok(NEW.barang_id, NEW.qty) */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `tbl_produk`
--

DROP TABLE IF EXISTS `tbl_produk`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tbl_produk` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nama_barang` varchar(30) DEFAULT NULL,
  `stok` int DEFAULT NULL,
  `min_stok` int DEFAULT NULL,
  `harga` double DEFAULT '0',
  `jenis_produk_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `jenis_produk_id` (`jenis_produk_id`),
  CONSTRAINT `tbl_produk_ibfk_1` FOREIGN KEY (`jenis_produk_id`) REFERENCES `tbl_jenis_produk` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=23 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tbl_produk`
--

LOCK TABLES `tbl_produk` WRITE;
/*!40000 ALTER TABLE `tbl_produk` DISABLE KEYS */;
INSERT INTO `tbl_produk` VALUES (1,'Buku Tulis',43,10,7200,6),(2,'Pensil 2B',100,20,2000,6),(3,'Indomie goreng',15,30,1000,3),(4,'Pulpen Hitam',70,20,3000,6),(5,'Teh Botol Sosro',60,10,3000,4),(6,'Acer Nitro 5',40,5,5000,5),(7,'Indomie Soto Lamongan',30,5,15000,3),(8,'Spidol Permanen',20,5,10000,6),(9,'Nutrisari',10,5,20000,4),(10,'Televisi 34 Inch',15,20,5000,1),(21,'Kecap Sedap',50,10,5000,3),(22,'Kecap Sedap',50,10,5000,3);
/*!40000 ALTER TABLE `tbl_produk` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-11-19 10:25:43
