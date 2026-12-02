const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

// Check if MongoDB is installed
function checkMongoDB() {
  return new Promise((resolve, reject) => {
    const mongoCheck = spawn('mongod', ['--version']);
    
    mongoCheck.on('error', (error) => {
      console.error('\x1b[31m%s\x1b[0m', 'MongoDB is not installed or not in PATH. Please install MongoDB first.');
      reject(error);
    });
    
    mongoCheck.stdout.on('data', (data) => {
      console.log('\x1b[32m%s\x1b[0m', 'MongoDB is installed.');
      resolve();
    });
  });
}

// Start MongoDB server
function startMongoDB() {
  console.log('\x1b[36m%s\x1b[0m', 'Starting MongoDB server...');
  
  const mongoProcess = spawn('mongod', ['--dbpath', path.join(__dirname, 'data', 'db')]);
  
  mongoProcess.stdout.on('data', (data) => {
    console.log(`MongoDB: ${data}`);
  });
  
  mongoProcess.stderr.on('data', (data) => {
    console.error(`MongoDB Error: ${data}`);
  });
  
  mongoProcess.on('close', (code) => {
    console.log(`MongoDB process exited with code ${code}`);
  });
  
  return mongoProcess;
}

// Start backend server
function startBackend() {
  console.log('\x1b[36m%s\x1b[0m', 'Starting backend server...');
  
  // Create data/db directory if it doesn't exist
  const dbDir = path.join(__dirname, 'data', 'db');
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }
  
  const serverProcess = spawn('npm', ['run', 'dev'], {
    cwd: path.join(__dirname, 'backend'),
    shell: true,
    stdio: 'inherit'
  });
  
  serverProcess.on('close', (code) => {
    console.log(`Backend server process exited with code ${code}`);
  });
  
  return serverProcess;
}

// Start frontend server
function startFrontend() {
  console.log('\x1b[36m%s\x1b[0m', 'Starting frontend server...');
  
  const clientProcess = spawn('npm', ['run', 'dev'], {
    cwd: path.join(__dirname, 'frontend'),
    shell: true,
    stdio: 'inherit'
  });
  
  clientProcess.on('close', (code) => {
    console.log(`Frontend server process exited with code ${code}`);
  });
  
  return clientProcess;
}

// Main function to start all services
async function startServices() {
  console.log('\x1b[35m%s\x1b[0m', '=== Flood Emergency Management System ===');
  
  try {
    // Check MongoDB installation
    await checkMongoDB();
    
    // Create data directory if it doesn't exist
    const dataDir = path.join(__dirname, 'data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir);
    }
    
    // Start MongoDB
    const mongoProcess = startMongoDB();
    
    // Wait for MongoDB to start
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Start backend and frontend servers
    const backendProcess = startBackend();
    const frontendProcess = startFrontend();
    
    // Handle termination
    process.on('SIGINT', () => {
      console.log('\x1b[35m%s\x1b[0m', 'Shutting down all services...');
      
      mongoProcess.kill();
      backendProcess.kill();
      frontendProcess.kill();
      
      process.exit(0);
    });
  } catch (error) {
    console.error('\x1b[31m%s\x1b[0m', 'Failed to start services:', error);
  }
}

// Start all services
startServices(); 