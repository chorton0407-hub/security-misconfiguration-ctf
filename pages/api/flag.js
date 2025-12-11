export default function handler(req, res) {

  const REAL_ADMIN_PASSWORD = "SuperSecretAdmin123";

  const { password } = req.query;


  if (!password) {
    return res.status(400).json({ error: "Missing password parameter." });
  }

  if (password !== REAL_ADMIN_PASSWORD) {

    return res.status(403).json({ error: "Invalid admin password." });
  }

  return res.status(200).json({
    message: "Welcome, admin!",
    flag: "FLAG{security_misconfiguration_env_file}"
  });
}