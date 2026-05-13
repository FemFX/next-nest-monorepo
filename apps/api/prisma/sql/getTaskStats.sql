WITH months AS (
      SELECT generate_series(
        date_trunc('year', CURRENT_DATE),
        date_trunc('year', CURRENT_DATE) + interval '11 months',
        interval '1 month'
      ) AS month
    )
    SELECT
      TO_CHAR(m.month, 'YYYY-MM') AS month,
      EXTRACT(YEAR FROM m.month) AS year,
      COUNT(*) FILTER (
        WHERE DATE_TRUNC('month', "created_at") = m.month
        AND "is_archived" = false
      ) AS created_tasks,
      COUNT(*) FILTER (
        WHERE DATE_TRUNC('month', "due_date") = m.month
        AND "is_archived" = false
      ) AS completed_tasks
    FROM months m
    LEFT JOIN "tasks" t ON
      (DATE_TRUNC('month', "created_at") = m.month
       OR DATE_TRUNC('month', "due_date") = m.month)
    AND "is_archived" = false
    GROUP BY m.month
    ORDER BY m.month;