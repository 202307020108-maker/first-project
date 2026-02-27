const { users } = require("../data/store");

exports.getUsers = (req, res) => {
  res.json(users);
};

exports.addUser = (req, res) => {
  users.push(req.body);
  res.json({ message: "User created" });
};
    