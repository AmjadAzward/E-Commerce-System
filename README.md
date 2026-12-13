<div align="center">

![Urban Food — Online grocery ordering](assets/banner.svg)

[![Live demo on Vercel](https://img.shields.io/badge/Live_demo-Vercel-121212?style=for-the-badge&logo=vercel)](https://urban-food-amjad.vercel.app/)
![PHP](https://img.shields.io/badge/PHP-6469A9?style=for-the-badge&logo=php&logoColor=white)
![Oracle](https://img.shields.io/badge/Oracle-DB-C83224?style=for-the-badge)
![MongoDB](https://img.shields.io/badge/MongoDB-16834A?style=for-the-badge&logo=mongodb&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=222222)

[Try the demo](https://urban-food-amjad.vercel.app/) · [Features](#features) · [Screenshots](#screenshots) · [Local setup](#local-setup)

</div>

**Urban Food** lets customers shop for fruit, vegetables and dairy products. Staff can manage stock, suppliers, orders and deliveries from the admin panel.

> [!NOTE]
> The [Vercel demo](demo/) uses six sample products and prices. Log in with username `demo` and password `demo`, or register a fictional profile. Browse categories, add items, complete a simulated checkout and confirm receipt in My Orders. The cart, demo profile and feedback stay in the current browser tab. The demo collects no payments and sends no orders.

## Features

The [full PHP application](E-commerce/) includes the following features.

| Area | What you can do |
| --- | --- |
| Customer account | Register, sign in, edit your profile and track orders. |
| Storefront | Browse products, add items to your cart and check out. |
| Administration | Manage customers, products, suppliers, orders and deliveries. |
| Feedback | Submit and read customer reviews stored in MongoDB. |

## Screenshots

![Urban Food application preview](Images/IMG-20250619-WA0027.jpg)

<details>
<summary>View two more screenshots</summary>

![Urban Food application view 2](Images/IMG-20250619-WA0024.jpg)

![Urban Food application view 3](Images/IMG-20250619-WA0021.jpg)

</details>

## Local setup

The Vercel build uses the customer pages, styles and scripts from `E-commerce/`. It replaces PHP calls with tab-local sample data. Administration and shared database records require the full application.

To run the Vercel version locally with Node.js and Python 3, run these commands from the repository root and open [localhost:8170](http://localhost:8170/).

```sh
node demo/build.mjs
python3 -m http.server 8170 --bind 127.0.0.1 --directory demo/public
```

For the full application, install Apache with PHP, Oracle Database and MongoDB. Enable the PHP extensions `oci8` and `mongodb`, then restart Apache.

1. Clone the repository into your Apache document root.

   ```sh
   git clone https://github.com/AmjadAzward/E-Commerce-System.git
   ```

2. Create the Oracle tables, functions, procedures and triggers using the [SQL reference PDFs](Project%20Files/Codes/).
3. Configure the local Oracle connection in [db_connect.php](E-commerce/db_connect.php) and check the MongoDB connection in [save_feedback.php](E-commerce/save_feedback.php) and [fetch_feedback.php](E-commerce/fetch_feedback.php).
4. Start both databases and Apache, then open [Urban Food locally](http://localhost/E-Commerce-System/E-commerce/).

## License

This project is developed for academic or client purposes. Redistribution or commercial use is not permitted without prior authorization.
