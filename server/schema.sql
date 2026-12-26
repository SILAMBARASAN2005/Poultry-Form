CREATE DATABASE IF NOT EXISTS blessing_egg_mart
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE blessing_egg_mart;

CREATE TABLE IF NOT EXISTS customers (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  customer_code VARCHAR(40) NOT NULL UNIQUE,
  name VARCHAR(120) NOT NULL,
  business_name VARCHAR(160) NOT NULL,
  phone VARCHAR(32) NOT NULL,
  whatsapp_number VARCHAR(32) NULL,
  email VARCHAR(180) NULL,
  area VARCHAR(100) NOT NULL,
  address TEXT NULL,
  opening_due DECIMAL(12,2) NOT NULL DEFAULT 0,
  opening_egg_balance INT UNSIGNED NOT NULL DEFAULT 0,
  credit_limit DECIMAL(12,2) NOT NULL DEFAULT 0,
  payment_preference VARCHAR(40) NOT NULL DEFAULT 'Cash + UPI',
  delivery_route VARCHAR(120) NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'Active',
  notes VARCHAR(500) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_customers_business (business_name),
  INDEX idx_customers_area (area)
);

CREATE TABLE IF NOT EXISTS sales (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  invoice_number VARCHAR(32) NOT NULL UNIQUE,
  customer_id BIGINT UNSIGNED NOT NULL,
  quantity INT UNSIGNED NOT NULL,
  rate_per_egg DECIMAL(8,2) NOT NULL,
  amount DECIMAL(12,2) NOT NULL,
  payment_method ENUM('Cash','UPI','Split','Credit') NOT NULL DEFAULT 'Credit',
  payment_status ENUM('Paid','Partial','Pending') NOT NULL DEFAULT 'Pending',
  delivery_status ENUM('Out for delivery','Partially delivered','Delivered') NOT NULL DEFAULT 'Out for delivery',
  sale_date DATE NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_sales_customer FOREIGN KEY (customer_id) REFERENCES customers(id),
  INDEX idx_sales_date (sale_date),
  INDEX idx_sales_customer_date (customer_id, sale_date)
);

CREATE TABLE IF NOT EXISTS payments (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  customer_id BIGINT UNSIGNED NOT NULL,
  sale_id BIGINT UNSIGNED NULL,
  amount DECIMAL(12,2) NOT NULL,
  method ENUM('Cash','UPI') NOT NULL,
  paid_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_payments_customer FOREIGN KEY (customer_id) REFERENCES customers(id),
  CONSTRAINT fk_payments_sale FOREIGN KEY (sale_id) REFERENCES sales(id),
  INDEX idx_payments_date (paid_at)
);

CREATE TABLE IF NOT EXISTS stock_movements (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  movement_type ENUM('Purchase','Sale','Damaged','Adjustment') NOT NULL,
  quantity INT NOT NULL,
  note VARCHAR(255) NULL,
  movement_date DATE NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_stock_movement_date (movement_date)
);

CREATE TABLE IF NOT EXISTS module_records (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  module_key VARCHAR(100) NOT NULL,
  payload JSON NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_module_records_key (module_key, id)
);
