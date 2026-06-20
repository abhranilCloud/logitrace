const express = require('express'); const cors = require('cors'); const path = require('path'); const app = express(); app.use(cors()); app.use(express.json()); app.use(express.static(path.join(__dirname, '../public'))); app.use('/api/inventory', require('./routes/inventory')); app.listen(3013, () => console.log('LogiTrace on 3013'));

// Caching middleware
