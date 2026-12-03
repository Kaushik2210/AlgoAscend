CREATE TABLE learning_progress (
  user_id text PRIMARY KEY REFERENCES "user"(id) ON DELETE CASCADE,
  progress jsonb NOT NULL DEFAULT '{}'::jsonb
);
