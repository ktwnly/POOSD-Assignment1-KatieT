
const API_URL = 'http://127.0.0.1:8000/api/SearchColors.php';

describe('Search Colors API integration tests', () => {

    test('returns matching colors for a valid search', async () => {

        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                search: 'Blue',
                userId: 1
            })
        });

        const data = await response.json();

        expect(response.status).toBe(200);
        expect(data).toHaveProperty('results');
        expect(Array.isArray(data.results)).toBe(true);
        expect(data.results).toContain('Blue');
        expect(data).toHaveProperty('error', '');

    });

    test('returns an error when no matching colors are found', async () => {

        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                search: 'NotAColor',
                userId: 1
            })
        });

        const data = await response.json();

        expect(response.status).toBe(200);
        expect(data).toHaveProperty('error', 'No Records Found');

    });

});
