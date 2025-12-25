CREATE TABLE events (
    event_id    VARCHAR(64) PRIMARY KEY,
    title       VARCHAR(255) NOT NULL,
    description TEXT,
    start_at    DATETIME NOT NULL,
    venue       VARCHAR(200),
    banner_url  VARCHAR(512),
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

SELECT * FROM events;

INSERT INTO events (event_id, title, description, start_at, venue, banner_url)
VALUES
    ('event-1', 'Event 1', 'Description for Event 1', '2023-10-01 10:00:00', 'Venue 1', ''),
    ('event-2', 'Event 2', 'Description for Event 2', '2023-10-02 11:00:00', 'Venue 2', ''),
    ('event-3', 'Event 3', 'Description for Event 3', '2023-10-03 12:00:00', 'Venue 3', '');

