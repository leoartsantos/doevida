
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");
const app = express();

app.use(cors());
app.use(express.json());

// Arquivos do front-end
app.use(express.static(path.join(__dirname, "public")));

// Rotas dos hemocentros
app.use("/api/hemocentros", require("./routes/hemocentros"));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`doe vida rodando em http://localhost:${PORT}`);
});
