# API Documentation

## `POST /api/users/register`

Register a new user account.

### Description

This endpoint allows a new user to register by providing a username, email, and password. On successful registration, a JWT token and user details are returned.

### Request Body

Send a JSON object with the following fields:

```json
{
  "username": "string (required)",
  "email": "string (required, valid email format)",
  "password": "string (required, minimum 6 characters)"
}
```

### Example Request

```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

### Responses

| Status Code | Description                                      | Response Body Example                                                                                 |
|-------------|--------------------------------------------------|------------------------------------------------------------------------------------------------------|
| 201         | User registered successfully                     | `{ "token": "<jwt_token>", "user": { "username": "...", "email": "...", "_id": "..." } }`           |
| 400         | Validation error (missing/invalid fields)        | `{ "errors": [ { "msg": "...", "param": "...", ... } ] }`                                            |
| 409         | User already exists with the provided email      | `{ "msg": "User already exists" }`                                                                  |
| 500         | Internal server error                            | `{ "msg": "Internal server error" }` (not explicitly handled, but possible on server failure)        |

### Notes

- All fields are required.
- Password must be at least 6 characters.
- Email must be unique and in a valid format.
- On success, a JWT token is returned for authentication.

---

## `POST /api/users/login`

Authenticate a user and return a JWT token.

### Description

This endpoint allows an existing user to log in by providing their email and password. On successful authentication, a JWT token and user details are returned.

### Request Body

Send a JSON object with the following fields:

```json
{
  "email": "string (required, valid email format)",
  "password": "string (required)"
}
```

### Example Request

```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

### Responses

| Status Code | Description                                      | Response Body Example                                                                                 |
|-------------|--------------------------------------------------|------------------------------------------------------------------------------------------------------|
| 200         | User logged in successfully                      | `{ "token": "<jwt_token>", "user": { "username": "...", "email": "...", "_id": "..." } }`           |
| 400         | Validation error (missing/invalid fields)        | `{ "errors": [ { "msg": "...", "param": "...", ... } ] }`                                            |
| 401         | Invalid credentials or user not found            | `{ "msg": "User not found" }` or `{ "msg": "Invalid credentials" }`                                 |
| 500         | Internal server error                            | `{ "msg": "Internal server error" }` (not explicitly handled, but possible on server failure)        |

### Notes

- Both fields are required.
- On success, a JWT token is returned for authentication.
- If the email or password is incorrect, a 401 status is returned.

---

## `GET /api/users/profile`

Get the authenticated user's profile.

### Description

This endpoint returns the profile information of the currently authenticated user. The request must include a valid JWT token in the `Authorization` header as a Bearer token or as a cookie.

### Request Headers

| Header           | Value                        | Required |
|------------------|-----------------------------|----------|
| Authorization    | Bearer `<jwt_token>`         | Yes      |

### Example Request

```
GET /api/users/profile
Authorization: Bearer <jwt_token>
```

### Responses

| Status Code | Description                        | Response Body Example                                                                 |
|-------------|------------------------------------|--------------------------------------------------------------------------------------|
| 200         | User profile fetched successfully  | `{ "username": "...", "email": "...", "_id": "..." }`                               |
| 401         | Unauthorized or invalid token      | `{ "msg": "Not authorized, token failed" }`                                         |

### Notes

- Requires authentication.
- Returns the user's profile information.

---

## `GET /api/users/logout`

Log out the authenticated user.

### Description

This endpoint logs out the currently authenticated user by invalidating their JWT token (blacklisting it) and clearing the authentication cookie.

### Request Headers

| Header           | Value                        | Required |
|------------------|-----------------------------|----------|
| Authorization    | Bearer `<jwt_token>`         | Yes      |

### Example Request

```
GET /api/users/logout
Authorization: Bearer <jwt_token>
```

### Responses

| Status Code | Description                        | Response Body Example                        |
|-------------|------------------------------------|---------------------------------------------|
| 200         | User logged out successfully       | `{ "msg": "Logged out successfully" }`      |
| 401         | Unauthorized or invalid token      | `{ "msg": "Not authorized, token failed" }` |

### Notes

- Requires authentication.
- The JWT token is blacklisted and cannot be used again.
- The authentication cookie is cleared.

---

# Captain API Documentation

## `POST /api/captains/register`

Register a new captain (driver) account.

### Description

Allows a new captain to register by providing their name, email, password, and vehicle details. On success, returns a JWT token and the captain's details.

### Request Body

```json
{
  "name": "string (required, min 3 characters)",
  "email": "string (required, valid email format)",
  "password": "string (required, min 6 characters)",
  "vehicle": {
    "color": "string (required, min 3 characters)",
    "plate": "string (required, min 3 characters)",
    "capacity": "integer (required, min 1)",
    "type": "string (required, one of: 'car', 'bike', 'auto')"
  }
}
```

### Example Request

```json
{
  "name": "John Driver",
  "email": "john.driver@example.com",
  "password": "driverPass123",
  "vehicle": {
    "color": "Red",
    "plate": "MP09AB1234",
    "capacity": 4,
    "type": "car"
  }
}
```

### Responses

| Status Code | Description                                      | Response Body Example                                                                                 |
|-------------|--------------------------------------------------|------------------------------------------------------------------------------------------------------|
| 201         | Captain registered successfully                  | `{ "token": "<jwt_token>", "captain": { ...captainDetails } }`                                       |
| 400         | Validation error (missing/invalid fields)        | `{ "errors": [ { "msg": "...", "param": "...", ... } ] }`                                            |
| 409         | Captain already exists with the provided email   | `{ "message": "Captain already exists" }`                                                            |
| 500         | Internal server error                            | `{ "msg": "Internal server error" }` (not explicitly handled, but possible on server failure)        |

---

## `POST /api/captains/login`

Authenticate a captain and return a JWT token.

### Description

Allows an existing captain to log in by providing their email and password. On success, returns a JWT token and the captain's details.

### Request Body

```json
{
  "email": "string (required, valid email format)",
  "password": "string (required)"
}
```

### Example Request

```json
{
  "email": "john.driver@example.com",
  "password": "driverPass123"
}
```

### Responses

| Status Code | Description                                      | Response Body Example                                                                                 |
|-------------|--------------------------------------------------|------------------------------------------------------------------------------------------------------|
| 200         | Captain logged in successfully                   | `{ "token": "<jwt_token>", "captain": { ...captainDetails } }`                                       |
| 400         | Validation error (missing/invalid fields)        | `{ "errors": [ { "msg": "...", "param": "...", ... } ] }`                                            |
| 401         | Invalid credentials or captain not found         | `{ "message": "Captain not found" }` or `{ "message": "Invalid credentials" }`                      |
| 500         | Internal server error                            | `{ "msg": "Internal server error" }` (not explicitly handled, but possible on server failure)        |

### Notes

- All fields are required unless specified.
- Email and plate must be unique and valid.
- Password must be at least 6 characters.
- Vehicle type must be one of: `car`, `bike`, `auto`.
- On success, a JWT token is returned for authentication.