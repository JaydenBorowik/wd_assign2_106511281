COS10005 Web Development
Assignment 2 – Restaurant Discovery & Reservation Website

Student Name: Jayden Borowik
Student ID: 106511281

---

WEBSITE STRUCTURE


Files included:

index.html
* Home page for the site. Shows basic info and navigation

restaurants.html
* Displays six restaurants available on the platform along with prices, menus, etc

recommend.html
* Allows users to receive restaurant recommendations based on dietary preferences, budget and dining purpose.

register.html
* Allows users to create an account.
* Includes JavaScript validation for username and password creation.

reservation.html
* Allows users to reserve a table with payment selection and calulations

bill.html
* Calculates an estimated dining cost based on restaurant and group size.

css/style.css
* Main stylesheet used across all pages including desktop, molbile and tablet css

js/script.js
* Contains recommendation logic.
* Registration form validation.
* Reservation form validation.
* Dynamic deposit updates.
* Payment method display logic.
* Estimated bill calculator.

images/

* Contains all website images.

---

## GITHUB REPOSITORY

GitHub Repository:

[PASTE YOUR GITHUB REPOSITORY LINK HERE]

---

## JAVASCRIPT VALIDATION LOGIC

Registration Form Validation

The registration form validates:

* Username must contain at least 5 characters.
* Username may only contain letters, numbers and underscores.
* Email must be entered in a valid email format.
* Phone number must contain between 8 and 15 digits.
* Password must contain:

  * At least 10 characters
  * One uppercase letter
  * One lowercase letter
  * One number
  * One special character
* Confirm Password must match Password.
* A gender option must be selected.

If validation fails, error messages are displayed and the form is not submitted.

Reservation Form Validation

The reservation form validates:

* Email address format.
* Phone number must contain at least 10 digits.
* A restaurant must be selected.
* Reservation date cannot be in the past.
* Number of people must be greater than 0.
* Online payment requires a credit card number.
* Credit card numbers must be either 15 or 16 digits
error message displayed if validation is wrong

Recommendation System

The recommendation page uses rule-based logic and generates recommendations based of budget, diet and reason. Different combinations produce different restaurant recommendations.

---

## KNOWN ISSUES / LIMITATIONS

The main limitation is that the website is purely for showcase. All data is static and does not update. Data is not stored either

---

## REFERENCES

All website content and code were created by the author.

Images:
All images were gather via google images or by company website


JavaScript and HTML references:
https://www.w3schools.com
https://developer.mozilla.org
Week 1-11 lab work
---