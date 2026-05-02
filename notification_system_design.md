# Notification System with Logging Middleware

## Overview

This project is a simple **frontend notification dashboard** built using React.
It fetches notifications from an API, displays them with filtering and pagination, and includes a reusable **logging middleware** for tracking application events.

---

## Project Structure

```
root/
 ├── logging_middleware/
 ├── notification_system/
 ├── notification_app/
 ├── notification_app_fe/
      └── src/
          ├── App.js
          └── logging_middleware/
              └── log.js
```

---

## Features

### Notification Display

* Fetches notifications from API
* Displays latest notifications

### Filtering

* Filter by type:

  * Placement
  * Event
  * Result

### Pagination

* Shows 5 notifications per page
* Navigate using Prev / Next buttons

### Priority Sorting

Notifications are sorted by priority:

```
placement > event > result
```

### Logging Middleware

* Centralized logging function
* Sends logs to external API
* Used across application events

---

## Tech Stack

* React JS
* JavaScript (ES6)
* Fetch API
* Basic CSS

---

## API Endpoints

### Notifications API

```
GET http://20.207.122.28/evaluation-service/notifications
```

### Logging API

```
POST http://20.207.122.28/evaluation-service/logs
```

---

## Setup Instructions

1. Clone the repository:

```
git clone <your-repo-link>
```

2. Navigate to frontend folder:

```
cd notification_app_fe
```

3. Install dependencies:

```
npm install
```

4. Start the application:

```
npm start
```

---

## Notes

* If API fails due to network/CORS issues, fallback dummy data is used.
* Logging function is implemented as a reusable module.

---

## Conclusion

This project demonstrates:

* API integration
* State management using React hooks
* Modular code structure
* Logging middleware implementation

---
