const express = require("express");
const cors = require("cors");
const app = express();
const userRoutes = require("./routes/users");

// Middlewares
app.use(cors());
app.use(express.json());

app.use("/users", userRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
