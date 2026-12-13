import { generateToken, buildIdGenerator } from "../utils.js";

export default (app) => {
  const users = [];

  const generateId = buildIdGenerator();

  app.get("/users/new", (req, res) => res.view("src/views/users/new"));

  // BEGIN (write your solution here)
  app.post("/users", (req, res) => {
    const id = generateId();
    const token = generateToken();
    const user = {
      id,
      ...req.body,
      token,
    };

    users.push(user);
    res.cookie("token", token);

    return res.redirect(`/users/${id}`);
  });

  app.get("/users/:id", (req, res) => {
    const { id } = req.params;
    const { token } = req.cookies;
    const user = users.find((item) => String(item.id) === String(id));

    if (!user || user.token !== token) {
      return res.send("User not found");
    }

    return res.view("src/views/users/show", { user });
  });
  // END
};