-- Event Session Time Conflict
SELECT a.event_id,
       a.title AS session1,
       b.title AS session2
FROM Sessions a
JOIN Sessions b ON a.event_id = b.event_id
AND a.session_id < b.session_id
AND a.start_time < b.end_time
AND a.end_time > b.start_time;