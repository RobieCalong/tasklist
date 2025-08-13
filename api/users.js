import express, { Router } from "express";
import { createToken, verifyToken } from "#utils/jwt";
import { createUser, getUserByUsername } from "#db/queries/users";
import requireBody from "#middleware/requireBody";

import bcrypt from "bcrypt";

const router = express(Router());

router.route("/").get((req, res) => {
  res.send("router level route: GET /users works");
});

//      /users/register
router
  .route("/register")
  .post(requireBody(["username", "password"]), async (req, res) => {
    //middleware: requireBody being used

    //username and password comes from client as a HTTP request
    const { username, password } = req.body;
    const user = await createUser(username, password);
    // console.log(user);

    //payload must be an object that should carry the user's id
    const payload = { id: user.id };
    const token = createToken(payload);
    // console.log(token);

    //note: json should send back an object of { token: token }
    res.status(201).json({ token });
  });

//       /users/login
router
  .route("/login")
  .post(requireBody(["username", "password"]), async (req, res) => {
    //middleware used requireBody()

    const { username, password } = req.body;

    //check if the username is in the db and get passwordHash
    const compareUser = await getUserByUsername(username);
    const passwordHash = compareUser.password;
    //compares user password with the stored db password
    const isMatch = await bcrypt.compare(password, passwordHash);
    if (!isMatch) {
      return res.status(401).send("Invalid credentials");
    }

    const payload = { id: compareUser.id };
    const token = createToken(payload);

    res.status(200).json({ token });
  });

export default router;
