// src/data/musicData.js

export const categories = [
  { id: 'all', name: 'Todas' },
  { id: 'cumbia', name: 'Cumbia Peruana' },
  { id: 'navidad', name: 'Navidad' },
  { id: 'baladas', name: 'Baladas' },
  { id: 'reggaeton', name: 'Reggaetón' },
];

export const songs = [
  // CUMBIA PERUANA
  { id: 1, title: 'Tu Recuerdo', artist: 'Corazón Serrano', category: 'cumbia', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&h=300&fit=crop' },
  { id: 2, title: 'Olvídame', artist: 'Corazón Serrano', category: 'cumbia', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&h=300&fit=crop' },
  { id: 3, title: 'Tu Amor Fue Una Mentira', artist: 'Agua Marina', category: 'cumbia', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop' },
  { id: 4, title: 'Paloma Ajena', artist: 'Agua Marina', category: 'cumbia', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop' },
  { id: 5, title: 'Te Vas', artist: 'Grupo 5', category: 'cumbia', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3', cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop' },
  { id: 6, title: 'El Ritmo De Mi Corazón', artist: 'Grupo 5', category: 'cumbia', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3', cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop' },
  
  // NAVIDAD (Usando YouTube con ytId)
  { id: 7, title: 'Cholito Jesús', artist: 'Los Toribianitos', category: 'navidad', ytId: '9Vj6R7Y8e6U', cover: 'https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=300&h=300&fit=crop' },
  { id: 8, title: 'Ven A Mi Casa Esta Navidad', artist: 'Los Toribianitos', category: 'navidad', ytId: 'sV9o4XKqP7k', cover: 'https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=300&h=300&fit=crop' },
  { id: 9, title: 'Noche De Paz', artist: 'Juan Diego Flórez', category: 'navidad', ytId: 'Cw8y1C5m2uI', cover: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=300&h=300&fit=crop' },
  { id: 10, title: 'Navidad', artist: 'Eva Ayllón', category: 'navidad', ytId: 'J5k2L9m8N1c', cover: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=300&h=300&fit=crop' },
  
  // BALADAS
  { id: 11, title: 'Solo Soy', artist: 'Luigi Montagne', category: 'baladas', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3', cover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop' },
  { id: 12, title: 'Lejos De Ti', artist: "Pelo D'Ambrosio", category: 'baladas', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3', cover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop' },
  { id: 13, title: 'Olvidarte', artist: 'Daniel Lazo', category: 'baladas', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3', cover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop' },
  { id: 14, title: 'YA FUE', artist: 'Zetto', category: 'baladas', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3', cover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop' },
  
  // REGGAETON
  { id: 15, title: 'Bukutu', artist: 'DNP El Demente Musical', category: 'reggaeton', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3', cover: 'https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=300&h=300&fit=crop' },
  { id: 16, title: 'La Fama', artist: 'Shakira', category: 'reggaeton', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', cover: 'https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=300&h=300&fit=crop' },
  { id: 17, title: 'Loca', artist: 'J Balvin', category: 'reggaeton', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', cover: 'https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=300&h=300&fit=crop' },
];

export const radios = [
  // ... (tus radios quedan exactamente igual, no las toco)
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
];