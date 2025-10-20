import { fastify } from 'fastify';
import { DatabaseMemory } from './database/database-memory.js';
import pool from './database/database-scripts.js';

const server = fastify();

const database = new DatabaseMemory();

server.get('/videos', (request) => {

    const { title } = request.query;

    return database.list(title)
})


server.get('/teste', async (request) => {

    const res = await pool.query('SELECT NOW()');

    return (res.rows);
})

server.get('/videos/:uuid', (request) => {
    const { uuid } = request.params;

    return database.show(uuid)
})

server.post('/videos', (request, response) => {

    const video = database.create(request.body)

    return response.status(201).send(video);
})

server.put('/videos/:uuid', (request, response) => {

    const { uuid } = request.params;

    database.update(uuid, request.body)

    return response.status(204).send();
})

server.delete('/videos/:uuid', (request, response) => {

    const { uuid } = request.params;

    database.delete(uuid)

    return response.status(204).send();
})

server.listen({
    port: 3333,
})