#!/usr/bin/env node

const { exec } = require('child_process');
const { promisify } = require('util');

const execAsync = promisify(exec);

async function killPort(port) {
  try {
    // En macOS/Linux, encontrar el PID del proceso que usa el puerto
    const { stdout } = await execAsync(`lsof -ti:${port}`);
    const pids = stdout.trim().split('\n').filter(pid => pid);
    
    if (pids.length > 0) {
      console.log(`🔪 Matando procesos en puerto ${port}: ${pids.join(', ')}`);
      
      // Matar cada proceso
      for (const pid of pids) {
        try {
          await execAsync(`kill -9 ${pid}`);
          console.log(`✅ Proceso ${pid} terminado`);
        } catch (error) {
          console.log(`⚠️  No se pudo terminar proceso ${pid}: ${error.message}`);
        }
      }
    } else {
      console.log(`✅ Puerto ${port} está libre`);
    }
  } catch (error) {
    // Si no hay procesos usando el puerto, lsof retorna error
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
