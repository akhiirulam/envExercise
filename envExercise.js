import http from "http";
import env from "dotenv";

env.config();

const dbURL = process.env.DATABASE_URL;

console.log(dbURL);

const server = http.createServer((res, req) => {});

server.listen(3000, () => {
  console.log("Serever is running", 3000);
});
