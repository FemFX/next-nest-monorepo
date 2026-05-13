 SELECT
      um."user_id",
      c."name",
      COUNT(*) AS task_count
    FROM "task_members" um
    JOIN "tasks" t ON um."task_id" = t."id" AND t."is_archived" = false
    JOIN "users" u ON um."user_id" = u."id"
    JOIN "contacts" c ON u."contact_id" = c."id"
    WHERE t."status" = 'done'
    GROUP BY um."user_id", c."name"
    ORDER BY task_count DESC
    LIMIT 1;