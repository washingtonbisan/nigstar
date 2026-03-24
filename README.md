# Welcome to 07 Backend Integration

---

## Task

To build a full stack social media that integrates multiple backend services, authentication, database, file storage, server actions and API routes, while keeping them sync with good and modern frontend principles.

## Description

It was built with nextjs 16. External libraries and resources like Shadcn, neon database, Prisma, Postgresql, where used to build individual parts, and then connect the database, the front end to the backend.

- further description
- Clerk for authentication — user registration, login, session management, and protected routes
- Prisma ORM + Neon PostgreSQL — relational data modelling for Users, Posts, Comments, Likes, Follows, and Notifications
- Server Actions — form handling and data mutations (create post, toggle like, add comment, update profile, toggle follow) run securely on the server with revalidatePath cache invalidation
- UploadThing — image file uploads for post media with client-side dropzone and server-side validation
- REST API Routes — /api/tasks and /api/uploadthing endpoints built inside the Next.js App Router
- Notification System — automatic LIKE, COMMENT, and FOLLOW notifications written in database - - transactions to prevent partial writes
- Optimistic UI — like counts update instantly on click and revert on failure, giving a smooth user experience

## Installation

The major installations where the libraries used, and external resources listed above.

## Usage

npm run dev # Start development server at http://localhost:3000
npm run build # Build for production
npm start # Start production server

```
./my_project argument1 argument2
```

### The Core Team

I alone carried out this project

<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>
