
/* =================================
   1. GENERAL STYLING
================================= */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #ffffff;
    color: #111111;
}

a {
    text-decoration: none;
    color: inherit;
}


/* =================================
   2. HEADER AND NAVIGATION
================================= */

header {
    width: 100%;
    padding: 25px 5%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: white;
}

.logo {
    font-size: 28px;
    font-weight: 900;
    letter-spacing: 5px;
}

nav ul {
    display: flex;
    list-style: none;
    gap: 35px;
}

nav ul li a {
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 1px;
    transition: opacity 0.3s;
}

nav ul li a:hover {
    opacity: 0.5;
}

.header-icons {
    display: flex;
    gap: 20px;
    font-size: 11px;
    text-transform: uppercase;
}


/* =================================
   3. HERO SECTION
================================= */

.hero {
    height: 85vh;
    min-height: 500px;
    background-image:
        linear-gradient(
            rgba(0, 0, 0, 0.25),
            rgba(0, 0, 0, 0.25)
        ),
        url("https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1800");

    background-size: cover;
    background-position: center 35%;

    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    color: white;
}

.hero-content p {
    font-size: 11px;
    letter-spacing: 4px;
    margin-bottom: 25px;
}

.hero-content h1 {
    font-size: clamp(45px, 7vw, 95px);
    font-weight: 400;
    line-height: 1.05;
    margin-bottom: 35px;
    letter-spacing: -3px;
}

.hero-button {
    display: inline-block;
    padding: 15px 30px;
    border: 1px solid white;
    font-size: 10px;
    letter-spacing: 2px;
    transition: 0.3s;
}

.hero-button:hover {
    background-color: white;
    color: black;
}


/* =================================
   4. NEW ARRIVALS
================================= */

.new-arrivals {
    padding: 100px 5%;
}

.section-heading {
    text-align: center;
    margin-bottom: 50px;
}

.section-heading p {
    font-size: 10px;
    letter-spacing: 3px;
    color: #777;
    margin-bottom: 15px;
}

.section-heading h2 {
    font-size: 36px;
    font-weight: 400;
}

.product-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
}

.product-card {
    overflow: hidden;
}

.product-image {
    width: 100%;
    height: 420px;
    overflow: hidden;
    background-color: #f1f1f1;
}

.product-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s;
}

.product-card:hover img {
    transform: scale(1.05);
}

.product-card h3 {
    font-size: 13px;
    font-weight: 400;
    margin-top: 18px;
    margin-bottom: 8px;
}

.product-card p {
    font-size: 12px;
    color: #666;
}


/* =================================
   5. SHOPPING BUTTON
================================= */

.add-to-bag {
    width: 100%;
    margin-top: 15px;
    padding: 12px;
    border: 1px solid #111;
    background: white;
    color: #111;
    cursor: pointer;
    font-size: 10px;
    letter-spacing: 1px;
    transition: 0.3s;
}

.add-to-bag:hover {
    background: #111;
    color: white;
}


/* =================================
   6. EDITORIAL BANNER
================================= */

.editorial {
    height: 550px;

    background-image:
        linear-gradient(
            rgba(0, 0, 0, 0.3),
            rgba(0, 0, 0, 0.3)
        ),
        url("https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1800");

    background-size: cover;
    background-position: center;

    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    color: white;
}

.editorial-content p {
    font-size: 10px;
    letter-spacing: 3px;
    margin-bottom: 20px;
}

.editorial-content h2 {
    font-size: clamp(40px, 6vw, 75px);
    font-weight: 400;
    margin-bottom: 30px;
}

.editorial-content a {
    display: inline-block;
    border-bottom: 1px solid white;
    padding-bottom: 8px;
    font-size: 11px;
    letter-spacing: 2px;
}


/* =================================
   7. FOOTER
================================= */

footer {
    padding: 70px 5%;
    text-align: center;
    background-color: #f7f7f7;
}

.footer-logo {
    font-size: 30px;
    font-weight: 900;
    letter-spacing: 6px;
    margin-bottom: 20px;
}

footer p {
    font-size: 11px;
    color: #777;
}

.footer-links {
    display: flex;
    justify-content: center;
    gap: 30px;
    margin: 30px 0;
}

.footer-links a {
    font-size: 11px;
    text-transform: uppercase;
}

.copyright {
    margin-top: 40px;
}


/* =================================
   8. RESPONSIVE DESIGN
================================= */

@media (max-width: 900px) {

    .product-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    nav ul {
        gap: 15px;
    }

    .product-image {
        height: 350px;
    }

}

@media (max-width: 600px) {

    header {
        flex-wrap: wrap;
        gap: 20px;
    }

    .logo {
        font-size: 23px;
    }

    nav {
        order: 3;
        width: 100%;
    }

    nav ul {
        justify-content: space-between;
        gap: 10px;
    }

    nav ul li a {
        font-size: 9px;
    }

    .header-icons {
        font-size: 9px;
    }

    .hero {
        height: 70vh;
    }

    .hero-content h1 {
        letter-spacing: -1px;
    }

    .new-arrivals {
        padding: 65px 4%;
    }

    .product-grid {
        gap: 20px 10px;
    }

    .product-image {
        height: 260px;
    }

    .product-card h3 {
        font-size: 11px;
    }

    .editorial {
        height: 400px;
    }

    .footer-links {
        gap: 15px;
    }

}
