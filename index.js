const app = require("./src/app");
const connectToDatabase = require("./src/database");
const PORT = process.env.PORT;

connectToDatabase();

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
