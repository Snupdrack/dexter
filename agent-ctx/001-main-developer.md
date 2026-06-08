# Task: DAX - Servicios Digitales Platform

## Summary
Built a complete single-page application for "DAX - Servicios Digitales", a digital procedures/services platform with the following features:

## What was built

### Database
- Updated Prisma schema with `sessionToken` field on User model
- Seeded 27 services across 6 categories (Actas, RFC, SAT, Buró de Crédito, IMSS, Infonavit)
- Created default admin user: admin@dax.com / admin123

### API Routes (10 endpoints)
- `POST /api/seed` - Seed database with services and admin user
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Validate session token
- `GET /api/services` - List all active services (public)
- `POST /api/services` - Create service (admin only)
- `PUT /api/services/[id]` - Update service (admin only)
- `DELETE /api/services/[id]` - Delete/deactivate service (admin only)
- `GET /api/transactions` - List user transactions (or all for admin)
- `POST /api/transactions` - Create deposit request
- `PUT /api/transactions/[id]` - Approve/reject deposit (admin)
- `GET /api/orders` - List user orders (or all for admin)
- `POST /api/orders` - Create order (deducts balance)
- `PUT /api/orders/[id]` - Update order status/result (admin)
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/users` - List all users
- `PUT /api/admin/users/[id]` - Update user (activate/deactivate, adjust balance)
- `POST /api/upload` - Upload receipt file

### Frontend (Single Page Application)
All rendered within `/` using React state-based navigation:

1. **Landing Page** - Hero section with DAX logo, service catalog with category filtering, payment info section
2. **Login View** - Email/password form with error handling
3. **Register View** - Name, email, phone, password form
4. **User Dashboard** (5 tabs):
   - Inicio: Welcome, balance, quick actions
   - Servicios: Full catalog with search/filter, order dialog
   - Recargar Saldo: Bank transfer details, deposit form with file upload, transaction history
   - Mis Pedidos: Order list with status tracking and result data
   - Mi Perfil: User info, change password
5. **Admin Dashboard** (5 tabs):
   - Panel: Stats cards (users, deposits, orders, revenue)
   - Usuarios: User table with activate/deactivate and balance editing
   - Servicios: CRUD for services (add, edit, delete)
   - Depósitos: Pending deposit review with approve/reject
   - Pedidos: Order management with status updates and result data

### Design
- Dark theme with blue accents (matching DAX logo)
- Mobile responsive with hamburger menu
- Spanish language throughout
- Category-based color coding for services
- Status badges with color coding
- All shadcn/ui components

## Technical Details
- Session management via sessionToken stored in User model + localStorage
- Balance system: deposits approved by admin add to balance, ordering deducts from balance
- File upload for deposit receipts stored in /public/uploads/
- Auto-initialization on first visit (seed API call)
- Lint clean, no errors
