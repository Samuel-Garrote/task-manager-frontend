# Task Manager Frontend

Angular app to manage projects and tasks. It uses the [Task Manager API](https://github.com/Samuel-Garrote/task-manager-api), built with Spring Boot.

**Live demo (first version of the project, same features):** https://task-management-service-frontend.vercel.app

## Features

- Register, log in and log out with JWT
- Create and list projects
- Create, edit and delete the tasks of each project
- Routes protected with a guard
- Interceptor that adds the token to the requests and goes back to the login when it expires
- Dark and responsive design

## Tech stack

Angular 21 (standalone components and signals) · Reactive Forms · RxJS · TypeScript · SCSS

## Structure

```
components      one per screen or piece of UI
service         calls to the API, with signals for the data
models          request and response interfaces
guards          route protection
interceptors    adds the JWT to the requests
```

## Running it

Start the [API](https://github.com/Samuel-Garrote/task-manager-api) first (`http://localhost:8085`), then:

```bash
npm install
npm start
```

The app opens on `http://localhost:4200`.
