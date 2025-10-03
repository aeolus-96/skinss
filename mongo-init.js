/* eslint-disable no-undef */
// MongoDB initialization script - db is a global variable in MongoDB shell context

// Get the target database (db is globally available in MongoDB shell)
const targetDb = db.getSiblingDB(process.env.MONGO_DB_NAME || "skinceuticals")

// Declare the db variable if it's not already available
const dbVar = db || global.db

// Create collections with validation
targetDb.createCollection("users", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["email", "password", "firstName", "lastName"],
      properties: {
        email: { bsonType: "string", pattern: "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+.[a-zA-Z]{2,}$" },
        password: { bsonType: "string", minLength: 6 },
        firstName: { bsonType: "string", minLength: 1 },
        lastName: { bsonType: "string", minLength: 1 },
        role: { enum: ["user", "admin"] },
      },
    },
  },
})

targetDb.createCollection("products", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "price", "category"],
      properties: {
        name: { bsonType: "string", minLength: 1 },
        price: { bsonType: "number", minimum: 0 },
        category: { bsonType: "string", minLength: 1 },
      },
    },
  },
})

// Create indexes for performance
targetDb.users.createIndex({ email: 1 }, { unique: true })
targetDb.products.createIndex({ category: 1 })
targetDb.products.createIndex({ name: "text", description: "text" })

// Ensure orders collection is created before creating indexes on it
targetDb.createCollection("orders", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["userId", "createdAt"],
      properties: {
        userId: { bsonType: "objectId" },
        createdAt: { bsonType: "date" },
      },
    },
  },
})

targetDb.orders.createIndex({ userId: 1 })
targetDb.orders.createIndex({ createdAt: -1 })

print("Database initialized successfully")
