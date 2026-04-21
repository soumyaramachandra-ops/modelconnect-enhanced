ModelConnect backend quick setup

1) Frontend
- Copy .env.example to .env
- Set:
  VITE_API_URL=http://localhost:5000/api

2) Backend
- Open /backend
- Copy .env.example to .env
- Set your MongoDB connection string in MONGODB_URI
- Then run:
  npm install
  npm run seed
  npm run dev

3) Frontend run
- From project root:
  npm install
  npm run dev

Demo accounts after seeding:
- Model: demo@modelconnect.com / password123
- Client: client@modelconnect.com / password123
