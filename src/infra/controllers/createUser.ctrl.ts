import { Request, Response } from "express";
import postgres from "postgres";

const sql = postgres({
  host: "0.0.0.0",
  port: 5432,
  database: "postgres",
  user: "postgres",
  password: "postgres",
}); // will use psql environment variables

async function insertUser({ name, id, surname, document, role, username }) {
  const users = await sql`
    insert into users
      (name, id, surname, document, role, username)
    values
      (${name}, ${id}, ${surname}, ${document}, ${role}, ${username})
    returning name, id, surname, document, role, username
  `;
  // users = Result [{ name: "Murray", age: 68 }]
  return users;
}

export async function handleUserCreation /*controlador*/(
  req: Request,
  res: Response
) {
  await insertUser({
    name: req.body.name,
    id: req.body.id,
    surname: req.body.surname,
    document: req.body.document,
    role: req.body.role,
    username: req.body.username
  });
  res.send("Hello World");
}
