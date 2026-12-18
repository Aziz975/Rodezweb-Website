-- Database schema for the Rodez Web admin panel.
-- Safe to re-run (/api/install or phpMyAdmin import): every statement is "IF NOT EXISTS" / only-if-empty.

CREATE TABLE IF NOT EXISTS admins (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL DEFAULT 'Admin',
  email VARCHAR(255) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  token_version INT UNSIGNED NOT NULL DEFAULT 0,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  last_login_at DATETIME NULL,
  password_changed_at DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_admins_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Blog articles (used by controllers/blogController.js and routes/blogRoutes.js)
CREATE TABLE IF NOT EXISTS blog_posts (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL,
  description TEXT NULL,
  excerpt TEXT NULL,
  content LONGTEXT NULL,
  image VARCHAR(500) NULL,
  categories JSON NULL,
  tags JSON NULL,
  author_name VARCHAR(150) NULL DEFAULT 'admin',
  publication_date DATETIME NULL,
  read_time VARCHAR(50) NULL,
  status ENUM('draft','published') NULL DEFAULT 'draft',
  seo_title VARCHAR(255) NULL,
  meta_description VARCHAR(320) NULL,
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY slug (slug),
  KEY idx_status (status),
  KEY idx_publication_date (publication_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Editable hero section (used by routes/hero.js -> /api/hero)
CREATE TABLE IF NOT EXISTS hero_sections (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  title_line_1 VARCHAR(255) NULL,
  title_line_2 VARCHAR(255) NULL,
  title_line_3 VARCHAR(255) NULL,
  title_line_4 VARCHAR(255) NULL,
  description TEXT NULL,
  image VARCHAR(500) NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- One starting hero row (only inserted when the table is empty)
INSERT INTO hero_sections (title_line_1, title_line_2, title_line_3, title_line_4, description, image)
SELECT
  'Your Growth Starts',
  'With Better Digital',
  'Marketing',
  NULL,
  'From SEO and paid advertising to web development and branding, we help businesses attract more customers, generate qualified leads, and scale faster.',
  NULL
FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM hero_sections);

-- Editable home page content: hero text and phone video (/api/home-content)
CREATE TABLE IF NOT EXISTS site_content (
  content_key VARCHAR(60) NOT NULL,
  content_value TEXT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (content_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Careers: job vacancies posted by the admin (routes/careerRoutes.js -> /api/careers)
CREATE TABLE IF NOT EXISTS jobs (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  title VARCHAR(200) NOT NULL,
  slug VARCHAR(220) NOT NULL,
  department VARCHAR(120) NULL,
  location VARCHAR(150) NULL,
  employment_type VARCHAR(60) NULL,
  experience VARCHAR(100) NULL,
  salary VARCHAR(100) NULL,
  openings INT UNSIGNED NOT NULL DEFAULT 1,
  summary VARCHAR(500) NULL,
  description TEXT NULL,
  responsibilities TEXT NULL,
  requirements TEXT NULL,
  status ENUM('open','closed','draft') NOT NULL DEFAULT 'open',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_jobs_slug (slug),
  KEY idx_jobs_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Careers: candidate applications. job_title is a snapshot so exports stay
-- readable even after a vacancy is deleted (job_id is then set to NULL).
CREATE TABLE IF NOT EXISTS job_applications (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  job_id INT UNSIGNED NULL,
  job_title VARCHAR(200) NOT NULL,
  full_name VARCHAR(150) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(40) NOT NULL,
  city VARCHAR(120) NULL,
  total_experience VARCHAR(60) NULL,
  current_company VARCHAR(150) NULL,
  current_ctc VARCHAR(60) NULL,
  expected_ctc VARCHAR(60) NULL,
  notice_period VARCHAR(60) NULL,
  linkedin_url VARCHAR(500) NULL,
  portfolio_url VARCHAR(500) NULL,
  cover_letter TEXT NULL,
  resume_path VARCHAR(255) NULL,
  resume_name VARCHAR(255) NULL,
  status ENUM('new','reviewed','shortlisted','rejected','hired') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_applications_job (job_id),
  KEY idx_applications_created (created_at),
  CONSTRAINT fk_applications_job FOREIGN KEY (job_id) REFERENCES jobs (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Contact form messages (/api/contact, /api/admin/messages)
CREATE TABLE IF NOT EXISTS contact_messages (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(150) NOT NULL,
  email VARCHAR(255) NOT NULL,
  service VARCHAR(60) NOT NULL,
  title VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('new','read','replied') NOT NULL DEFAULT 'new',
  email_sent TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_contact_status (status),
  KEY idx_contact_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
