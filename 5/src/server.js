import fastify from "fastify";
import view from "@fastify/view";
import pug from "pug";
import getUsers from "./utils.js";

export default async () => {
  const app = fastify();

  const users = getUsers();

  // BEGIN (write your solution here)
  await app.register(view, {
    engine: { pug },
    root: "src/views",
  });

  app.get("/users", (req, res) => {
    return res.view("users/index", { users });
  });

  app.get("/users/:id", (req, res) => {
    const { id } = req.params;
    const user = users.find((item) => String(item.id) === String(id));

    if (!user) {
      return res.code(404).send("User not found");
    }

    return res.view("users/show", { user });
  });
  // END

  return app;
};