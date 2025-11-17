CREATE TABLE categories (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL
);

CREATE TABLE services (
    id INT PRIMARY KEY AUTO_INCREMENT,
    categoryId INT,
    serviceName VARCHAR(255),
    type ENUM('Normal', 'VIP'),
    FOREIGN KEY (categoryId) REFERENCES categories(id) ON DELETE CASCADE
);

CREATE TABLE service_price_options (
    id INT PRIMARY KEY AUTO_INCREMENT,
    serviceId INT,
    duration VARCHAR(255),
    price FLOAT,
    type ENUM('Hourly', 'Weekly', 'Monthly'),
    FOREIGN KEY (serviceId) REFERENCES services(id) ON DELETE CASCADE
);
