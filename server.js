import 'dotenv/config';
import { fastify } from 'fastify';
import pool from './database/database-scripts.js';

const server = fastify();

//  Index
server.get('/videos', async (request) => {
  const { title = '', description = '', duration = '' } = request.query;

  const res = await pool.query(
    `SELECT * FROM videos 
     WHERE title ILIKE $1 
     AND description ILIKE $2 
     AND duration::text ILIKE $3
     ORDER BY id ASC`,
    [`%${title}%`, `%${description}%`, `%${duration}%`]
  );

  return res.rows;
});


//  Show
server.get('/videos/:id', async (request) => {
    const { id } = request.params;

    const res = await pool.query(`SELECT * FROM videos WHERE id = ${id}`);

    return (res.rows);
});

//  Create
server.post('/videos', (request, response) => {

    const { title, description, duration } = request.body;

    pool.query
        ('INSERT INTO videos (title, description, duration) VALUES ($1, $2, $3) RETURNING *',
        [title, description, duration])
            .then(res => {
                return response.status(201).send(res.rows[0]);
            });
});

//  Update
server.put('/videos/:id', (request, response) => {
    const body = request.body;

    pool.query
        ('UPDATE videos SET title = $1, description = $2, duration = $3 WHERE id = $4 RETURNING *',
        [body.title, body.description, body.duration, request.params.id]);

    return response.status(204).send();
});

//  Delete
server.delete('/videos/:id', (request, response) => {

    pool.query('DELETE FROM videos WHERE id = $1', [request.params.id]);

    return response.status(204).send();
});

server.listen({
    port: 3333,
})