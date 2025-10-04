#!/usr/bin/env node

const puppeteer = require('puppeteer');

async function monitorConsoleErrors() {
  console.log('🔍 Iniciando monitoreo de errores de consola...');
  
  const browser = await puppeteer.launch({ 
    headless: false,
    defaultViewport: null,
    args: ['--start-maximized']
  });
  
  const page = await browser.newPage();
  
  // Capturar errores de consola
  page.on('console', msg => {
    if (msg.type() === 'error') {
      console.log('❌ ERROR EN CONSOLA:', msg.text());
    } else if (msg.type() === 'warning') {
      console.log('⚠️  WARNING:', msg.text());
    }
  });
  
  // Capturar errores de página
  page.on('pageerror', error => {
    console.log('💥 ERROR DE PÁGINA:', error.message);
  });
  
  // Capturar errores de red
  page.on('requestfailed', request => {
    console.log('🌐 ERROR DE RED:', request.url(), request.failure().errorText);
  });
  
  try {
    // Navegar al frontend
    console.log('📱 Navegando a http://localhost:3000...');
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
    
    console.log('✅ Página cargada. Monitoreando errores...');
    console.log('💡 Haz clic en los botones del dashboard para ver errores en tiempo real');
    console.log('🛑 Presiona Ctrl+C para detener el monitoreo');
    
    // Mantener el navegador abierto
    await new Promise(() => {});
    
  } catch (error) {
    console.error('❌ Error al monitorear:', error.message);
  }
}

// Verificar si puppeteer está instalado
try {
  require.resolve('puppeteer');
  monitorConsoleErrors();
} catch (e) {
  console.log('📦 Instalando puppeteer...');
  const { execSync } = require('child_process');
  execSync('npm install puppeteer', { stdio: 'inherit' });
  console.log('✅ Puppeteer instalado. Ejecutando monitoreo...');
  monitorConsoleErrors();
}
