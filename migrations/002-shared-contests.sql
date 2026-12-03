CREATE TABLE shared_contests (
  id uuid PRIMARY KEY,
  owner_id text NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT statement_timestamp(),
  started_at timestamptz
);
CREATE TABLE shared_contest_members (
  contest_id uuid NOT NULL REFERENCES shared_contests(id) ON DELETE CASCADE,
  user_id text NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  joined_at timestamptz NOT NULL DEFAULT statement_timestamp(),
  PRIMARY KEY (contest_id, user_id)
);
CREATE INDEX shared_contest_members_user ON shared_contest_members (user_id, joined_at DESC);
CREATE TABLE shared_contest_solves (
  contest_id uuid NOT NULL,
  user_id text NOT NULL,
  problem_id text NOT NULL,
  points integer NOT NULL CHECK (points > 0),
  elapsed_ms integer NOT NULL CHECK (elapsed_ms >= 0),
  PRIMARY KEY (contest_id, user_id, problem_id),
  FOREIGN KEY (contest_id, user_id) REFERENCES shared_contest_members (contest_id, user_id) ON DELETE CASCADE
);
