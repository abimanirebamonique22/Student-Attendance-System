
const { test } = require('node:test');
const assert = require('node:assert');
const { createServer } = require('./server');

test('GET / should return the Student Attendance System page', async () => {
    const server = createServer();

    await new Promise(resolve => server.listen(0, resolve));

    try {
        const response = await fetch(`http://localhost:${server.address().port}/`);

        assert.strictEqual(response.status, 200);

        const content = await response.text();
        assert.ok(content.includes('Student'));
    } finally {
        await new Promise(resolve => server.close(resolve));
    }
});
