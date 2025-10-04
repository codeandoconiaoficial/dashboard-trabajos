#!/usr/bin/env node

const { exec } = require('child_process');
const { promisify } = require('util');
const os = require('os');

const execAsync = promisify(exec);

async function killPort(port) {
  const platform = os.platform();
  
  try {
    let command;
    let pids = [];
    
    if (platform === 'win32') {
      // Windows
      command = `netstat -ano | findstr :${port}`;
      const { stdout } = await execAsync(command);
      const lines = stdout.split('\n').filter(line => line.trim());
      
      for (const line of lines) {
        const parts = line.trim().split(/\s+/);
        const pid = parts[parts.length - 1];
        if (pid && pid !== '0') {
          pids.push(pid);
        }
      }
    } else {
      // macOS/Linux
      command = `lsof -ti:${port}`;
      const { stdout } = await execAsync(command);
      pids = stdout.trim().split('\n').filter(pid => pid);
    }
    
    if (pids.length > 0) {
      console.log(`🔪 Matando procesos en puerto ${port}: ${pids.join(', ')}`);
      
      for (const pid of pids) {
        try {
          if (platform === 'win32') {
            await execAsync(`taskkill /PID ${pid} /F`);
          } else {
            await execAsync(`kill -9 ${pid}`);
          }
          console.log(`✅ Proceso ${pid} terminado`);
        } catch (error) {
          console.log(`⚠️  No se pudo terminar proceso ${pid}: ${error.message}`);
        }
      }
    } else {
      console.log(`✅ Puerto ${port} está libre`);
    }
  } catch (error) {
    // Si no hay procesos usando el puerto, el comando retorna error
    console.log(`✅ Puerto ${port} está libre`);
  }
}

async function killPorts() {
  console.log('🚀 Preparando puertos para desarrollo...\n');
  
  await killPort(3000);
  await killPort(4000);
  
  console.log('\n✨ Puertos listos para desarrollo!\n');
}

// Ejecutar si se llama directamente
if (require.main === module) {
  killPorts().catch(console.error);
}

module.exports = { killPorts };
