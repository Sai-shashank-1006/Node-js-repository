# JWT Authorization Experiment

## Install and Run

```bash
npm install
npm start
```

## Login Endpoint

`POST http://localhost:3003/login`

```json
{
  "username": "admin",
  "password": "admin123"
}
```

Use the returned token as:

`Authorization: Bearer <token>`

for all `/students` endpoints.
