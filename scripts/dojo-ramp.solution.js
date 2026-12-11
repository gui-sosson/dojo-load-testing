import { sleep } from 'k6';
import http from 'k6/http';

// Solution of exercise 2: ramp from 0 to 250 virtual users in 2 minutes,
// to find when the p95 response time goes above 1 second.
// Look at the p95 curve against the number of virtual users in Grafana.
//
// Run it with: docker-compose run --rm k6 run /scripts/dojo-ramp.solution.js

const BASE_URL = __ENV.BASE_URL || 'http://app:8080';

export const options = {
  discardResponseBodies: true,
  scenarios: {
    'ramp-up': {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [{ duration: '2m', target: 250 }],
      gracefulRampDown: '0s',
    },
  },
  thresholds: {
    http_req_failed: ['rate <= 0'],
  },
};

export default function () {
  http.get(`${BASE_URL}/api/products`, { tags: { name: 'GET /api/products' } });
  sleep(1);

  const id = Math.floor(Math.random() * 100) + 1;
  http.get(`${BASE_URL}/api/products/${id}`, { tags: { name: 'GET /api/products/:id' } });
  sleep(1);
}
