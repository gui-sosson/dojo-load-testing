import { sleep } from 'k6';
import http from 'k6/http';

// Scenario against the dojo server (`server/server.js`).
// The journey of a customer is already written below: you only edit `options`.
//
// Run it with: docker-compose run --rm k6 run /scripts/dojo-scenario.js
// From your machine (k6 installed locally): BASE_URL=http://localhost:8080 k6 run scripts/dojo-scenario.js
// Options documentation: https://grafana.com/docs/k6/latest/using-k6/k6-options/reference/

const BASE_URL = __ENV.BASE_URL || 'http://app:8080';

export const options = {
  discardResponseBodies: true,
  // TODO: choose how many virtual users run the journey, and for how long.
  thresholds: {
    http_req_failed: ['rate <= 0'],
  },
};

// The journey of a customer: look at the product list, then open one product.
export default function () {
  http.get(`${BASE_URL}/api/products`, { tags: { name: 'GET /api/products' } });
  sleep(1);

  const id = Math.floor(Math.random() * 100) + 1;
  http.get(`${BASE_URL}/api/products/${id}`, { tags: { name: 'GET /api/products/:id' } });
  sleep(1);
}
