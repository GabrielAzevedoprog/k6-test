import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
    scenarios: {
        test02: {
            executor: 'ramping-vus', 
            stages: [
                { duration: '10s', target: 3 }, 
                { duration: '20s', target: 3 }, 
                { duration: '10s', target: 0 },
            ],
            exec: 'default',
        },
    },
    thresholds: {
        'http_req_duration': ['p(95)<500'], 
        'checks': ['rate>0.99'],            
    }
};


export default function () {
    const url = 'https://reqres.in/api/users?page=2';
        const res = http.get(url); 
    check(res, {
        'Status é 200 OK': (r) => r.status === 200,
    });
        sleep(1);
}