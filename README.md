## events-rsvp-aws

Serverless Event RSVP app — a compact, friendly demo of connecting a static frontend to AWS Lambda + API Gateway, persisting event data in RDS (MySQL) and RSVPs in DynamoDB, and hosting the frontend via S3 + CloudFront (Free Tier).

What’s included
- Frontend: simple HTML/CSS/JS UI
- Backend: Node.js Lambda function (API)
- Datastores: MySQL (RDS) for events + DynamoDB for RSVPs
- Hosting: S3 + CloudFront suggested for static frontend

## Notes on key pieces

Lambda handler: see handler — routes include /events, /event/{event_id}, /rsvp, /stats/{event_id}, /attendees/{event_id}.

API client: apiCall points to API Gateway base URL and parses responses.

Frontend behavior: loadEvents fetches events; openEventModal loads details, stats and attendees; submitRSVP posts RSVPs and refreshes stats.

## Deployment pointers

Frontend: upload index.html, styles.css, app.js, events.js, and utils.js to an S3 bucket configured for static hosting; front with CloudFront for global delivery.

Backend: package index.js and deploy as Lambda (Node), expose via API Gateway HTTP API. Set environment variables for DB and AWS region.

Databases: create MySQL RDS instance, run Script.sql to create and seed the events table. DynamoDB table event-rsvp-responses stores RSVP items and counters.

## Images / Screenshots

Overall architecutre:

[![archhitecture.png](https://i.postimg.cc/pVzPc8CK/archhitecture.png)](https://postimg.cc/dDQMLhz0)

Event list & rsvp:

[![Event-RSVP.png](https://i.postimg.cc/W3m0XzfK/Event-RSVP.png)](https://postimg.cc/vgB1mYyL)

[![Event-RSVP.png](https://i.postimg.cc/WbzJJ5jC/Event-RSVP.png)](https://postimg.cc/ppNdwYmJ)

API Gateway Routes:

[![API-Gateway-Create-HTTP-API-Step-2.png](https://i.postimg.cc/8PLgwS1y/API-Gateway-Create-HTTP-API-Step-2.png)](https://postimg.cc/2Vjt8gLv)


## License & authorship

Minimal demo code — adapt for learning and prototypes. No license file included.