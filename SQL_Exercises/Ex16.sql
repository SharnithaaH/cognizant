-- Unregistered Active Users
SELECT u.user_id, u.full_name, u.registration_date
FROM Users u
WHERE u.registration_date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)
AND u.user_id NOT IN (
    SELECT DISTINCT user_id FROM Registrations
);