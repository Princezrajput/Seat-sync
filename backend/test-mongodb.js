// MongoDB Connection Test Script
const mongoose = require('mongoose');
const keys = require('./config/keys');

console.log('='.repeat(50));
console.log('MongoDB Connection Test');
console.log('='.repeat(50));
console.log('\nConnection String:', keys.MongoURI ? keys.MongoURI.substring(0, 30) + '...' : 'NOT FOUND');
console.log('\nAttempting to connect...\n');

mongoose
  .connect(keys.MongoURI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log('✅ SUCCESS: MongoDB Connected!');
    console.log('Database Name:', mongoose.connection.name);
    console.log('Host:', mongoose.connection.host);
    console.log('Port:', mongoose.connection.port);
    console.log('\n✅ Connection test passed!');
    process.exit(0);
  })
  .catch((err) => {
    console.log('❌ FAILED: MongoDB Connection Error');
    console.log('\nError Details:');
    console.log('Error Name:', err.name);
    console.log('Error Message:', err.message);
    console.log('\nPossible Issues:');
    console.log('1. Internet connection not available');
    console.log('2. MongoDB Atlas cluster is paused or deleted');
    console.log('3. IP address not whitelisted in MongoDB Atlas');
    console.log('4. Wrong username/password in connection string');
    console.log('5. Network firewall blocking connection');
    console.log('\n❌ Connection test failed!');
    process.exit(1);
  });

// Timeout after 10 seconds
setTimeout(() => {
  console.log('\n⏱️  Connection timeout (10 seconds)');
  console.log('This might indicate:');
  console.log('- Slow internet connection');
  console.log('- MongoDB Atlas cluster is down');
  console.log('- Network issues');
  process.exit(1);
}, 10000);

