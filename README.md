# Digital Menu App - Frontend

Vue.js 3 + Tailwind CSS frontend for a mini digital menu app.

## Author
**Name:** Addisu Berihun Ademe  
**Email:** berihunaddisu9@gmail.com

## Setup Instructions

### Requirements
- Node.js 18+
- npm

### Steps
1. Clone the repository:
   ```bash
   git clone https://github.com/qelemmeda/dev-project-front.git
   cd dev-project-front
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start development server:
   ```bash
   npm run dev
   ```

Frontend runs at: http://localhost:5173

## Features
- Browse menu items publicly (no login required)
- View categories publicly
- Add to cart (requires login)
- Register with business details (name, email, phone, business name, TIN)
- Login with email and password
- Dashboard showing business info
- Admin can manage categories and menu items
- Tailwind CSS for styling
- Vue Router for navigation
- Composition API used throughout

## Notes
- Make sure backend is running at http://localhost:8000 first
- Registration shows credentials on success (simulates email)
