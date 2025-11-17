const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const SALT_ROUNDS = 10;
const JWT_SECRET = process.env.JWT_SECRET || 'secret_jwt_development';
const JWT_EXPIRES = process.env.JWT_EXPIRES || '1h';

exports.register = async (req, res) => {
  try {
    const { first_name, last_name, email, age, password, role } = req.body;
    if (!first_name || !last_name || !email || !age || !password)
      return res.status(400).json({ error: 'Faltan campos requeridos' });

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) return res.status(409).json({ error: 'Email ya registrado' });

    const hashed = bcrypt.hashSync(password, SALT_ROUNDS);

    const user = new User({
      first_name,
      last_name,
      email: email.toLowerCase(),
      age,
      password: hashed,
      role: role || 'user'
    });

    await user.save();
    const userToReturn = user.toObject();
    delete userToReturn.password;

    res.status(201).json({ message: 'Usuario creado', user: userToReturn });
  } catch {
    res.status(500).json({ error: 'Error al registrar usuario' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user || !bcrypt.compareSync(password, user.password))
      return res.status(401).json({ error: 'Credenciales inválidas' });

    const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, JWT_SECRET, {
      expiresIn: JWT_EXPIRES
    });

    res.json({ message: 'Login exitoso', token });
  } catch {
    res.status(500).json({ error: 'Error en login' });
  }
};

exports.current = async (req, res) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'No autorizado' });
    res.json({ user: req.user });
  } catch {
    res.status(500).json({ error: 'Error al obtener usuario actual' });
  }
};
