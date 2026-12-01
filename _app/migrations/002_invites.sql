-- One-time invites: the person sets their own password through the app; nobody else ever sees it.
CREATE TABLE IF NOT EXISTS invites (
  id          CHAR(26)     NOT NULL PRIMARY KEY,
  email       VARCHAR(190) NOT NULL,
  token_hash  CHAR(64)     NOT NULL,
  expires_at  DATETIME     NOT NULL,
  used_at     DATETIME     NULL,
  created_at  DATETIME     NOT NULL,
  UNIQUE KEY uq_invites_token (token_hash)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
