Vibeosys - Product Inventory (Pune Manufacturing Unit)
=====================================================

This is a standalone React single-page application. No internet or APIs required.

How to run:
-----------
1. Install Node.js (v16 or newer) on your computer if not already installed.
2. Open a terminal in this project folder (Vibeosys).
3. Run: npm install
4. Run: npm run dev
5. Open the URL shown in the terminal (usually http://localhost:5173) in your browser.

How to build for production:
-----------------------------
1. Run: npm run build
2. The built files will be in the "dist" folder. You can host this folder on any web server.

Pages:
------
- First page: List of all products (name as link to edit, category, total cost, number of raw materials).
- Second page: Add new product (product details + add materials with "Product +"). Total price, tax 10%, and total amount update when you change quantity or price.
- Third page: Edit existing product (same form as add; open by clicking product name on the list).

Tech used:
----------
React, React Router, Redux. No backend; data is stored in Redux only (resets on page refresh).
