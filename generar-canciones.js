// generar-canciones.js
import fs from 'fs';
import path from 'path';

// Función para limpiar los nombres de archivo
const formatearNombre = (nombreArchivo) => {
  let nombre = nombreArchivo.replace(/\.(mp3|m4a)$/i, '');
  nombre = nombre.replace(/_/g, ' ').replace(/-/g, ' - ');
  return nombre.charAt(0).toUpperCase() + nombre.slice(1);
};

// Función para adivinar el artista
const extraerArtista = (nombreArchivo) => {
  const partes = nombreArchivo.replace(/\.(mp3|m4a)$/i, '').split(' - ');
  return partes.length > 1 ? partes[0].trim() : 'Varios Artistas';
};

let idCounter = 1;
let resultado = '// src/data/musicData.js\n\n';

resultado += 'export const categories = [\n';
resultado += '  { id: \'all\', name: \'Todas\' },\n';
resultado += '  { id: \'cumbia\', name: \'Cumbia Peruana\' },\n';
resultado += '  { id: \'navidad\', name: \'Navidad\' },\n';
resultado += '  { id: \'baladas\', name: \'Baladas\' },\n'; // <-- NUEVA CATEGORÍA
resultado += '];\n\n';

resultado += 'export const songs = [\n';

const carpetas = [
  { nombre: 'CumbiaPeruana', categoria: 'cumbia' },
  { nombre: 'navidad', categoria: 'navidad' },
  { nombre: 'baladas', categoria: 'baladas' } // <-- NUEVA CARPETA
];

carpetas.forEach(({ nombre, categoria }) => {
  const rutaCarpeta = path.join(process.cwd(), 'public', 'music', nombre);
  
  if (fs.existsSync(rutaCarpeta)) {
    const archivos = fs.readdirSync(rutaCarpeta);
    
    archivos.forEach(archivo => {
      if (archivo.endsWith('.mp3') || archivo.endsWith('.m4a')) {
        const titulo = formatearNombre(archivo);
        const artista = extraerArtista(archivo);
        
        resultado += `  {\n`;
        resultado += `    id: ${idCounter},\n`;
        resultado += `    title: "${titulo.replace(/"/g, '\\"')}",\n`;
        resultado += `    artist: "${artista.replace(/"/g, '\\"')}",\n`;
        resultado += `    category: "${categoria}",\n`;
        resultado += `    src: "/music/${nombre}/${archivo}",\n`;
        resultado += `    cover: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=300&h=300&fit=crop"\n`;
        resultado += `  },\n`;
        idCounter++;
      }
    });
  } else {
    console.log(`⚠️ Omitiendo carpeta no encontrada: ${rutaCarpeta}`);
  }
});

resultado += '];\n\n';

// Agregamos las radios manualmente al final
resultado += `export const radios = [
  { id: 1, name: "Radio Moda", frequency: "97.3 FM", type: "aac", src: "https://mdstrm.com/audio/6839e1c82cc4c480fcd318dd/icecast.audio?property=audiocut" },
  { id: 2, name: "Radio Oxígeno", frequency: "102.1 FM", type: "hls", src: "https://mdstrm.com/audio/5fab0687bcd6c2389ee9480c/live.m3u8" },
  { id: 3, name: "Ritmo Romántica", frequency: "93.1 FM", type: "aac", src: "https://us-b4-p-e-cg11-audio.cdn.mdstrm.com/live-audio-aw/6839e2376607bdf6b2fcde27" },
  { id: 4, name: "RPP Noticias", frequency: "89.7 FM", type: "aac", src: "https://mdstrm.com/audio/5fab3416b5f9ef165cfab6e9/icecast.audio" },
  { id: 5, name: "Radio La Zona", frequency: "90.5 FM", type: "aac", src: "https://mdstrm.com/audio/5fada54116646e098d97e6a5/icecast.audio" },
  { id: 6, name: "Radio Felicidad", frequency: "88.9 FM", type: "aac", src: "https://mdstrm.com/audio/5fad731fcf097a068af3c8f7/icecast.audio" },
  { id: 7, name: "Radio Corazón", frequency: "94.3 FM", type: "aac", src: "https://mdstrm.com/audio/5fada514fc16c006bd63370f/icecast.audio" },
  { id: 8, name: "Radio Panamericana", frequency: "101.1 FM", type: "aac", src: "https://mdstrm.com/audio/6598b62dded1380470f4e539/icecast.audio?property=pe.radiocut.fm" },
  { id: 9, name: "Radio Disney Perú", frequency: "91.1 FM", type: "hls", src: "https://playerservices.streamtheworld.com/api/livestream-redirect/DISNEY_PER_LMAAC.m3u8" },
  { id: 10, name: "Studio 92", frequency: "92.5 FM", type: "aac", src: "https://mdstrm.com/audio/5fada553978fe1080e3ac5ea/icecast.audio" },
  { id: 11, name: "Radiomar", frequency: "104.3 FM", type: "hls", src: "https://mdstrm.com/audio/6839e261d2efddf5bfbc2d3d/live.m3u8?property=aiir" },
  { id: 12, name: "Radio Nueva Q", frequency: "107.1 FM", type: "aac", src: "https://mdstrm.com/audio/6839e1f153fcf56d988d5943/icecast.audio?property=audiocut" },
  { id: 13, name: "La Karibeña", frequency: "94.9 FM", type: "aac", src: "https://karibena.egostreaming.pe/radio/6898b6e52d9e088a6de159/" },
  { id: 14, name: "La Inolvidable", frequency: "93.7 FM", type: "hls", src: "https://mdstrm.com/audio/5fada553978fe1080e3ac5ea/live.m3u8" }
];\n`;

// Escribir el archivo final directamente
fs.writeFileSync(path.join(process.cwd(), 'src', 'data', 'musicData.js'), resultado, 'utf-8');

console.log('✅ ¡Éxito! Se ha generado el archivo src/data/musicData.js automáticamente.');
console.log(`🎵 Total de canciones agregadas: ${idCounter - 1}`);