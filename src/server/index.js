import { app } from "./server.js";
import dotenv from "dotenv";

dotenv.config()

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`API is only in port: ${PORT}`);
})