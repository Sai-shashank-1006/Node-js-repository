# Postman Test Examples

## GET all students

`GET http://localhost:3002/students`

## POST student

`POST http://localhost:3002/students`

```json
{
  "name": "Kiran",
  "email": "kiran@example.com",
  "department": "IT"
}
```

## PUT student

`PUT http://localhost:3002/students/1`

```json
{
  "department": "AI&DS"
}
```

## DELETE student

`DELETE http://localhost:3002/students/2`
