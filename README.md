
# Makan – Frontend

## About the Project

Makan is a food discovery and pickup-ordering website that connects customers with local food businesses, including restaurants, cafés, and home-based businesses.

The frontend provides the user interface where customers, sellers, and administrators can interact with the platform.

Customers can discover businesses, explore food menus, and place pickup orders. Sellers can manage their businesses, food items, and incoming orders. Administrators can manage business approvals and food categories.

## Technologies Used

- **React.js** – JavaScript library used to build the user interface.
- **JavaScript** – Used to implement frontend functionality.
- **HTML** – Used to structure the application.
- **CSS** – Used to style the website and create responsive layouts.
- **Axios** – Used to send HTTP requests and communicate with the backend.
- **React Router** – Used for navigation between pages.

## Main Features

### 1. User Authentication

- User registration and login.
- Different user roles: Customer, Seller, and Admin.
- Authentication using JWT tokens.
- Access to different pages based on user roles.

### 2. Customer Features

- Browse available food businesses.
- Search for businesses by name.
- Filter businesses by type.
- View business details and food menus.
- Place pickup orders.
- View order details and order statuses.

### 3. Seller Features

- Create and manage a business.
- View business approval status.
- Add and manage food items.
- Assign food items to categories.
- View incoming customer orders.
- Accept or reject orders.
- Update order statuses.

### 4. Admin Features

- View the admin dashboard.
- View all registered businesses.
- Approve or delete businesses.
- Manage food categories.

## Application Pages

The frontend includes the following main pages:

| Page | Description |
|---|---|
| Home Page | Introduces Makan and its main features. |
| Login | Allows users to log in. |
| Sign Up | Allows customers and sellers to register. |
| Browse Businesses | Displays available businesses with search and filtering. |
| Business Details | Displays business information and its food menu. |
| Seller Dashboard | Allows sellers to manage their business and food items. |
| My Orders | Displays customer or seller orders. |
| Admin Dashboard | Displays administrative information and management options. |
| Manage Businesses | Allows admins to approve and manage businesses. |
| Manage Categories | Allows admins to manage food categories. |

## Installation and Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
```

### 2. Navigate to the Frontend Folder

```bash
cd frontend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the frontend root directory.

Add the backend server URL:

```env
VITE_BACK_END_SERVER_URL=http://localhost:3000
```

Make sure the backend server is running and the environment variable name matches the one used in the frontend code.

### 5. Run the Frontend Application

```bash
npm run dev
```

Vite will provide a local development URL, usually:

```text
http://localhost:5173
```

Open the URL in your browser to access Makan.

## Communication with the Backend

The frontend communicates with the backend using Axios and service files.

These services handle requests to retrieve, create, update, and delete application data.

The main service files include:

- `businessService.js` – Handles business-related requests.
- `foodItemService.js` – Handles food item and category requests.
- `orderService.js` – Handles order-related requests.

The frontend sends requests to the backend API, and the backend processes the requests and communicates with the MongoDB database.

## User Roles

Makan supports three types of users:

### Customer

- Browse businesses.
- View food menus.
- Place pickup orders.
- View order information and status.

### Seller

- Create a business.
- Wait for admin approval.
- Manage food items after approval.
- View and manage customer orders.

### Admin

- View all businesses.
- Approve or delete businesses.
- Manage food categories.

## Screenshots

Screenshots of the Makan frontend can be added below to demonstrate the website pages and features.

### 1. Home Page

![Home Page](pictures/1.png)

### 2. Login Page

![Login Page](pictures/7.png)


### 3. Business Menu

![Business Menu](pictures/2.png)

### 4. Seller Dashboard

![Seller Dashboard](pictures/4.png)

### 5. Food Items Management

![Food Items Management](pictures/5.png)


### 6. Admin Dashboard

![Admin Dashboard](pictures/6.png)



## Future Improvements

The following features could be added to improve Makan in the future:

- **Online Payments:** Allow customers to pay for their orders through the website.
- **Delivery Option:** Introduce delivery services in addition to pickup.
- **Customer Reviews and Ratings:** Allow customers to review businesses and rate their food.
- **Location-Based Search:** Help customers discover businesses based on their current location.
- **Notifications:** Notify customers when their order status changes.
- **Advanced Search and Filters:** Provide more filtering options to help customers find food and businesses.

---

**Makan – Making local food discovery easier.**
