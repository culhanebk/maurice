"""
Maurice Registry — SQLite backend.

Stores file/image metadata and assignment records for Maurice's AI team.
Database file: registry.db (Database/ directory).

Usage from another agent or script:

    from registry import Registry
    db = Registry()

    # Add an assignment
    db.add_assignment(
        name="Design homepage hero",
        assigned_to="AJ",
        description="Create the hero section layout for the new homepage."
    )

    # Add a file linked to that assignment
    db.add_file(
        filename="hero-mockup.png",
        file_type="image/png",
        related_assignment_id=1,
        tags="homepage, hero, design",
        location="files/hero-mockup.png"
    )

    # Query
    db.get_all_files()
    db.get_files_by_assignment(1)
    db.get_all_assignments()
    db.get_assignment(1)
    db.search_files(tag="hero")
    db.update_assignment_status(1, "complete")
"""

import sqlite3
import os
from datetime import date
from pathlib import Path

DB_DIR = Path(__file__).resolve().parent
DB_PATH = DB_DIR / "registry.db"

SCHEMA = """\
CREATE TABLE IF NOT EXISTS assignments (
    id              INTEGER PRIMARY KEY AUTOINCREMENT,
    name            TEXT    NOT NULL,
    assigned_to     TEXT    NOT NULL,
    date_assigned   TEXT    NOT NULL DEFAULT (DATE('now')),
    status          TEXT    NOT NULL DEFAULT 'active'
                            CHECK (status IN ('active', 'complete', 'on_hold', 'cancelled')),
    description     TEXT
);

CREATE TABLE IF NOT EXISTS files (
    id                      INTEGER PRIMARY KEY AUTOINCREMENT,
    filename                TEXT    NOT NULL,
    file_type               TEXT    NOT NULL,
    date_received           TEXT    NOT NULL DEFAULT (DATE('now')),
    related_assignment_id   INTEGER,
    tags                    TEXT    DEFAULT '',
    location                TEXT    NOT NULL,
    UNIQUE(filename, location),
    FOREIGN KEY (related_assignment_id)
        REFERENCES assignments(id)
        ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_files_assignment
    ON files(related_assignment_id);

CREATE INDEX IF NOT EXISTS idx_assignments_status
    ON assignments(status);

CREATE INDEX IF NOT EXISTS idx_assignments_assigned_to
    ON assignments(assigned_to);
"""


class Registry:
    """Simple interface to the Team Inbox registry database."""

    def __init__(self, db_path=None):
        self.db_path = db_path or DB_PATH
        self._conn = sqlite3.connect(str(self.db_path))
        self._conn.row_factory = sqlite3.Row
        self._conn.execute("PRAGMA journal_mode=WAL")
        self._conn.execute("PRAGMA foreign_keys=ON")
        self._conn.executescript(SCHEMA)
        self._conn.commit()

    def close(self):
        self._conn.close()

    # ── Assignments ───────────────────────────────────────────────

    def add_assignment(self, name, assigned_to, description="",
                       date_assigned=None, status="active"):
        """Insert a new assignment. Returns the new row id."""
        date_assigned = date_assigned or date.today().isoformat()
        cur = self._conn.execute(
            """INSERT INTO assignments (name, assigned_to, date_assigned, status, description)
               VALUES (?, ?, ?, ?, ?)""",
            (name, assigned_to, date_assigned, status, description),
        )
        self._conn.commit()
        return cur.lastrowid

    def get_assignment(self, assignment_id):
        """Return a single assignment by id, or None."""
        row = self._conn.execute(
            "SELECT * FROM assignments WHERE id = ?", (assignment_id,)
        ).fetchone()
        return dict(row) if row else None

    def get_all_assignments(self):
        """Return all assignments, most recent first."""
        rows = self._conn.execute(
            "SELECT * FROM assignments ORDER BY date_assigned DESC"
        ).fetchall()
        return [dict(r) for r in rows]

    def get_assignments_by_member(self, member_name):
        """Return all assignments for a given team member."""
        rows = self._conn.execute(
            "SELECT * FROM assignments WHERE assigned_to = ? ORDER BY date_assigned DESC",
            (member_name,),
        ).fetchall()
        return [dict(r) for r in rows]

    def update_assignment_status(self, assignment_id, new_status):
        """Update the status of an assignment."""
        self._conn.execute(
            "UPDATE assignments SET status = ? WHERE id = ?",
            (new_status, assignment_id),
        )
        self._conn.commit()

    def update_assignment(self, assignment_id, **kwargs):
        """Update any columns on an assignment. Pass column=value pairs."""
        allowed = {"name", "assigned_to", "date_assigned", "status", "description"}
        updates = {k: v for k, v in kwargs.items() if k in allowed}
        if not updates:
            return
        set_clause = ", ".join(f"{col} = ?" for col in updates)
        values = list(updates.values()) + [assignment_id]
        self._conn.execute(
            f"UPDATE assignments SET {set_clause} WHERE id = ?", values
        )
        self._conn.commit()

    # ── Files ─────────────────────────────────────────────────────

    def add_file(self, filename, file_type, location,
                 related_assignment_id=None, tags="", date_received=None):
        """Insert a new file record. Returns the new row id."""
        date_received = date_received or date.today().isoformat()
        cur = self._conn.execute(
            """INSERT INTO files
               (filename, file_type, date_received, related_assignment_id, tags, location)
               VALUES (?, ?, ?, ?, ?, ?)""",
            (filename, file_type, date_received, related_assignment_id, tags, location),
        )
        self._conn.commit()
        return cur.lastrowid

    def get_file(self, file_id):
        """Return a single file record by id, or None."""
        row = self._conn.execute(
            "SELECT * FROM files WHERE id = ?", (file_id,)
        ).fetchone()
        return dict(row) if row else None

    def get_all_files(self):
        """Return all file records, most recent first."""
        rows = self._conn.execute(
            "SELECT * FROM files ORDER BY date_received DESC"
        ).fetchall()
        return [dict(r) for r in rows]

    def get_files_by_assignment(self, assignment_id):
        """Return all files linked to a given assignment."""
        rows = self._conn.execute(
            "SELECT * FROM files WHERE related_assignment_id = ? ORDER BY date_received DESC",
            (assignment_id,),
        ).fetchall()
        return [dict(r) for r in rows]

    def search_files(self, tag=None, file_type=None, filename=None):
        """Search files by tag substring, file_type, or filename substring."""
        clauses = []
        params = []
        if tag:
            clauses.append("tags LIKE ?")
            params.append(f"%{tag}%")
        if file_type:
            clauses.append("file_type = ?")
            params.append(file_type)
        if filename:
            clauses.append("filename LIKE ?")
            params.append(f"%{filename}%")
        if not clauses:
            return self.get_all_files()
        where = " AND ".join(clauses)
        rows = self._conn.execute(
            f"SELECT * FROM files WHERE {where} ORDER BY date_received DESC",
            params,
        ).fetchall()
        return [dict(r) for r in rows]

    def update_file(self, file_id, **kwargs):
        """Update any columns on a file record. Pass column=value pairs."""
        allowed = {"filename", "file_type", "date_received",
                    "related_assignment_id", "tags", "location"}
        updates = {k: v for k, v in kwargs.items() if k in allowed}
        if not updates:
            return
        set_clause = ", ".join(f"{col} = ?" for col in updates)
        values = list(updates.values()) + [file_id]
        self._conn.execute(
            f"UPDATE files SET {set_clause} WHERE id = ?", values
        )
        self._conn.commit()

    def delete_file(self, file_id):
        """Remove a file record by id."""
        self._conn.execute("DELETE FROM files WHERE id = ?", (file_id,))
        self._conn.commit()

    # ── Utility ───────────────────────────────────────────────────

    def summary(self):
        """Return a quick summary of the registry state."""
        file_count = self._conn.execute("SELECT COUNT(*) FROM files").fetchone()[0]
        assignment_count = self._conn.execute("SELECT COUNT(*) FROM assignments").fetchone()[0]
        active = self._conn.execute(
            "SELECT COUNT(*) FROM assignments WHERE status = 'active'"
        ).fetchone()[0]
        return {
            "total_files": file_count,
            "total_assignments": assignment_count,
            "active_assignments": active,
        }


# ── CLI convenience ───────────────────────────────────────────────
if __name__ == "__main__":
    import sys

    db = Registry()

    if len(sys.argv) < 2:
        print("Team Inbox Registry")
        print("=" * 40)
        s = db.summary()
        print(f"  Files:              {s['total_files']}")
        print(f"  Assignments:        {s['total_assignments']}")
        print(f"  Active assignments: {s['active_assignments']}")
        print()
        print("Usage:")
        print("  python registry.py summary")
        print("  python registry.py files")
        print("  python registry.py assignments")
        print("  python registry.py search <tag>")
        sys.exit(0)

    cmd = sys.argv[1]

    if cmd == "summary":
        s = db.summary()
        for k, v in s.items():
            print(f"  {k}: {v}")

    elif cmd == "files":
        for f in db.get_all_files():
            print(f"  [{f['id']}] {f['filename']}  ({f['file_type']})  "
                  f"tags={f['tags']}  assignment={f['related_assignment_id']}  "
                  f"{f['date_received']}  {f['location']}")

    elif cmd == "assignments":
        for a in db.get_all_assignments():
            print(f"  [{a['id']}] {a['name']}  → {a['assigned_to']}  "
                  f"status={a['status']}  {a['date_assigned']}")

    elif cmd == "search" and len(sys.argv) > 2:
        tag = sys.argv[2]
        for f in db.search_files(tag=tag):
            print(f"  [{f['id']}] {f['filename']}  tags={f['tags']}")

    else:
        print(f"Unknown command: {cmd}")

    db.close()
