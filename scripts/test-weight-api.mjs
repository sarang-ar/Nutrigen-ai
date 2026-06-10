// import fetch from 'node-fetch'; // Native fetch in Node 18+

const BASE_URL = 'http://localhost:3000';

async function testWeightAPI() {
    try {
        console.log('1. Registering new user...');
        const email = `weighttest${Date.now()}@example.com`;
        const password = 'password123';

        let res = await fetch(`${BASE_URL}/api/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: 'Weight Test User', email, password })
        });

        if (!res.ok) {
            console.log('Registration failed, trying login...');
        }

        console.log('2. Logging in...');
        res = await fetch(`${BASE_URL}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        if (!res.ok) throw new Error('Login failed');

        const cookies = res.headers.get('set-cookie');
        const token = cookies.split(';')[0];

        console.log('3. Adding initial weight (75kg)...');
        res = await fetch(`${BASE_URL}/api/user/weight`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Cookie': token
            },
            body: JSON.stringify({
                weight: 75,
                date: new Date().toISOString()
            })
        });

        if (!res.ok) {
            const err = await res.text();
            throw new Error(`Failed to add weight: ${err}`);
        }
        let data = await res.json();
        console.log('Weight Added:', data.currentWeight === 75 ? 'SUCCESS' : 'FAIL');
        console.log('History Length:', data.weightHistory ? data.weightHistory.length : 'UNDEFINED');

        console.log('4. Adding second weight (74kg) and target (70kg)...');
        res = await fetch(`${BASE_URL}/api/user/weight`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Cookie': token
            },
            body: JSON.stringify({
                weight: 74,
                targetWeight: 70,
                date: new Date().toISOString()
            })
        });

        if (!res.ok) {
            const err = await res.text();
            throw new Error(`Failed to update weight: ${err}`);
        }
        data = await res.json();
        console.log('Update Response Data:', JSON.stringify(data, null, 2));
        console.log('Weight Updated:', data.currentWeight === 74 ? 'SUCCESS' : 'FAIL');
        console.log('Target Set:', data.targetWeight === 70 ? 'SUCCESS' : 'FAIL');
        console.log('History Length:', data.weightHistory ? data.weightHistory.length : 'UNDEFINED');

    } catch (error) {
        console.error('Test Failed:', error);
    }
}

testWeightAPI();
