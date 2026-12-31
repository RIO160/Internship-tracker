-- Parameterized PostgreSQL query examples.
-- $1 is a prepared-statement parameter; replace it with an ID to run in SQL Editor.

-- Dashboard totals. Only counted rows contribute to rendered hours.
SELECT
    i.id AS internship_id,
    i.title,
    i.required_hours,
    COALESCE(
        SUM(tl.rendered_hours) FILTER (WHERE tl.status = 'counted'),
        0
    ) AS total_rendered_hours,
    GREATEST(
        i.required_hours - COALESCE(
            SUM(tl.rendered_hours) FILTER (WHERE tl.status = 'counted'),
            0
        ),
        0
    ) AS remaining_hours,
    CASE
        WHEN i.required_hours = 0 THEN 0
        ELSE LEAST(
            100,
            COALESCE(
                SUM(tl.rendered_hours) FILTER (WHERE tl.status = 'counted'),
                0
            ) / i.required_hours * 100
        )
    END AS completion_percent,
    COUNT(DISTINCT tl.work_date) FILTER (WHERE tl.status = 'counted') AS rendered_days
FROM internships AS i
LEFT JOIN time_logs AS tl ON tl.internship_id = i.id
WHERE i.id = $1
GROUP BY i.id, i.title, i.required_hours;

-- Most recent daily entries for one internship.
SELECT
    work_date,
    time_in,
    time_out,
    break_minutes,
    rendered_hours,
    undertime_hours,
    status,
    notes
FROM time_logs
WHERE internship_id = $1
ORDER BY work_date DESC
LIMIT 20;
