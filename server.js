const express = require('express');
const path = require('path');
const app = express();
app.use('/vendor/three', express.static(path.join(__dirname, 'node_modules/three')));
app.use(express.static(path.join(__dirname, 'public')));
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Zombie-överlevnad körs på port ${PORT}`));
