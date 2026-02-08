# UCommerce

Full-stack e-commerce app with Next.js (frontend) and Express.js (backend) using Docker.

## Structure
UCommerce/
- frontend/
- backend/
- docker-compose.yml

## Run
git clone https://github.com/<your-username>/UCommerce.git

cd UCommerce

docker-compose up --build

## Access
Frontend: http://localhost:3000  
Backend: http://localhost:3001  

## Notes
Frontend calls backend at: http://backend:3001  
Stop: docker-compose down
