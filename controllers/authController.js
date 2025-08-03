const users = require('../data/users.json');

exports.login = (req, res) => {
  const { username, password } = req.body;

  const user = users.find(u => u.username === username && u.password === password);

  if (user) {
    return res.status(200).json({ message: "Autenticación satisfactoria" });
  } else {
    return res.status(401).json({ error: "Error en la autenticación" });
  }
};
