// generar-lista.js
import fs from 'fs';
import path from 'path';

const categorias = ['navidad', 'CumbiaPeruana'];
let idCounter = 1;
let result = 'export const songs = [\n';

categorias.forEach(categoria => {
  const folderPath = path.join(process.cwd(), 'public', 'music', categoria);
  
  if (fs.existsSync(folderPath)) {
    const files = fs.readdirSync(folderPath);
    
    files.forEach(file => {
      if (file.endsWith('.mp3') || file.endsWith('.m4a')) {
        // Extraemos el nombre sin la extensión para usarlo como título
        const title = file.replace(/\.[^/.]+$/, "");
        
        result += `  {\n`;
        result += `    id: ${idCounter},\n`;
        result += `    title: "${title}",\n`;
        result += `    artist: "Artista Desconocido",\n`; // Puedes cambiarlo después
        result += `    category: "${categoria === 'CumbiaPeruana' ? 'cumbia' : 'navidad'}",\n`;
        result += `    src: "/music/${categoria}/${file}",\n`;
        result += `    cover: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=300&h=300&fit=crop"\n`;
        result += `  },\n`;
        idCounter++;
      }
    });
  } else {
    console.log(`⚠️ No se encontró la carpeta: ${folderPath}`);
  }
});

result += '];';
console.log(result);
console.log('\n✅ ¡Listo! Copia el texto de arriba y pégalo en tu musicData.js');