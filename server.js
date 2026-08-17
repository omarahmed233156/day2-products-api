const app = require("./app");

const PORT_NUMBER = 3000;

app.listen(PORT_NUMBER, () => {
  console.log(
    `Server running at http://localhost:${PORT_NUMBER}/api/v1`
  );
});