import http from 'k6/http';
import { check, sleep } from 'k6';

const postData = JSON.stringify({
    name: 'morpheus',
    job: 'leader'
});

export const options = {
    scenarios: {
        test02: {
            executor: 'constant-arrival-rate', 
            rate: 10, 
            duration: '1m', 
            preAllocatedVUs: 5,
            maxVUs: 20, 
            exec: 'default',
        },
    },
    thresholds: {
        'checks': ['rate>0.99'], 
    }
};

export default function () {
        const getUrl = 'https://reqres.in/api/users';
    const getRes = http.get(getUrl);
    check(getRes, {
        'GET status é 200 OK': (r) => r.status === 200,
    });
    const postUrl = 'https://reqres.in/api/users';
    const postRes = http.post(postUrl, postData, {
        headers: { 'Content-Type': 'application/json' },
    });
    check(postRes, {
        'POST status é 201 Created': (r) => r.status === 201,
    });
    sleep(0.5); 
}
