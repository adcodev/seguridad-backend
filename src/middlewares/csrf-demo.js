const crypto = require('crypto');
const tokensActivos = new Set();
function crearTokenCsrf(req, res) {
  const token = crypto.randomBytes(24).toString('hex');
  tokensActivos.add(token);
  res.cookie('csrf_token_demo', token, {
    httpOnly: true,
    sameSite: 'strict',
    secure: false, // En producción con HTTPS debe ser true.
    maxAge: 15 * 60 * 1000
  });
  res.json({ csrfToken: token });
}
function validarTokenCsrf(req, res, next) {
  const tokenHeader = req.get('X-CSRF-Token');
  const tokenCookie = req.cookies.csrf_token_demo;
  if (!tokenHeader || !tokenCookie) {
    return res.status(403).json({
      error: 'Token CSRF requerido',
      detalle: 'La solicitud debe incluir cookie y encabezado X-CSRF-Token.'
    });
  }
  if (tokenHeader !== tokenCookie || !tokensActivos.has(tokenHeader)) {
    return res.status(403).json({
      error: 'Token CSRF inválido',
      detalle: 'El token enviado no coincide con el token generado por el servidor.'
    });
  }
  next();
}
module.exports = {
  crearTokenCsrf,
  validarTokenCsrf
};