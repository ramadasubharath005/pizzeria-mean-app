# Pizzeria (MEAN stack)

An online pizza ordering app. Customers can browse pizzas, build a custom pizza from
ingredients with a live price, manage a cart and see an accurate bill.

## Architecture

```
Angular + Bootstrap (4200)
        |
   API Gateway (5000)
     |            |
pizza-service   ingredient-service
   (5001)           (5002)
     |                |
  pizza_db      ingredient_db      (MongoDB)
```

## Tech stack

- Angular 19 with Bootstrap 5
- Node.js and Express (gateway and two microservices)
- MongoDB with Mongoose

## How to run

1. Start MongoDB.
2. In each of `pizza-service`, `ingredient-service`, `gateway` and `client`, run `npm install`.
3. Run `node seed.js` once inside `pizza-service` and once inside `ingredient-service`.
4. Start the backend, one terminal each:
   - `cd pizza-service` then `node index.js`
   - `cd ingredient-service` then `node index.js`
   - `cd gateway` then `node index.js`
5. Start the frontend: `cd client` then `npx ng serve`, and open http://localhost:4200

## Pages

- Home
- Order Pizza
- Build Ur Pizza
- Shopping Cart