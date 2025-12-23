const bcrypt = require('bcrypt');

(async () => {
  const password = "admin1234";
  const hash = await bcrypt.hash(password, 10);
  console.log('Hash для пароля "' + password + '":');
  console.log(hash);
  process.exit();
})();
