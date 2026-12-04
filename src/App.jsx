// src/App.jsx
import React, { useState, useRef, useEffect } from 'react';
import {
  Play, Pause, SkipBack, SkipForward, Shuffle, Repeat,
  Volume2, Radio, Music, ListMusic, AlertCircle
} from 'lucide-react';
import Hls from 'hls.js';
import YouTube from 'react-youtube';
import { songs, categories, radios } from './data/musicData';
import './App.css';

// ErrorBoundary para evitar que errores internos de YouTube rompan la app
class YouTubeErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  componentDidCatch(error, errorInfo) {
    // Silenciamos el error en consola para no ensuciar el desarrollo
  }
  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

// Componente de YouTube modificado para no usar display: none
const YouTubePlayer = ({ videoId, isPlaying, onReady, onEnded, volume }) => {
  const playerRef = useRef(null);

  useEffect(() => {
    if (playerRef.current?.internalPlayer) {
      try {
        if (isPlaying) {
          playerRef.current.internalPlayer.playVideo();
        } else {
          playerRef.current.internalPlayer.pauseVideo();
        }
      } catch (error) {
        // Ignorar errores si el reproductor aún no está listo
      }
    }
  }, [isPlaying]);

  useEffect(() => {
    if (playerRef.current?.internalPlayer) {
      try {
        playerRef.current.internalPlayer.setVolume(volume * 100);
      } catch (error) {}
    }
  }, [volume]);

  const opts = {
    height: '1', // Tamaño mínimo en lugar de 0
    width: '1',
    playerVars: {
      autoplay: 0,
      controls: 0,
      disablekb: 1,
      fs: 0,
      modestbranding: 1,
      origin: window.location.origin,
    },
  };

  // Oculto pero presente en el DOM para que Chrome no bloquee el audio
  const hiddenStyle = {
    position: 'absolute',
    width: '1px',
    height: '1px',
    opacity: 0,
    pointerEvents: 'none',
    zIndex: -1,
    overflow: 'hidden'
  };

  return (
    <div style={hiddenStyle}>
      <YouTube
        videoId={videoId}
        opts={opts}
        onReady={onReady}
        onEnd={onEnded}
        ref={playerRef}
      />
    </div>
  );
};

function App() {
  const [activeTab, setActiveTab] = useState('songs');
  const [currentCategory, setCurrentCategory] = useState('all');
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  
  const [audioError, setAudioError] = useState(null);

  const audioRef = useRef(null);
  const hlsRef = useRef(null);
  const ytPlayerRef = useRef(null);

  const filteredSongs = currentCategory === 'all'
    ? songs
    : songs.filter(s => s.category === currentCategory);

  // MOTOR DE REPRODUCCIÓN NATIVO (MP3 y Radios)
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentSong?.src) return;

    setAudioError(null);
    setProgress(0);
    setDuration(0);

    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }
    audio.removeAttribute('src');
    audio.load();

    const src = currentSong.src;
    const type = currentSong.type; 

    if (type === 'hls') {
      if (Hls.isSupported()) {
        const hls = new Hls({
          enableWorker: true,
          lowLatencyMode: true,
          maxBufferLength: 30,
        });
        hls.loadSource(src);
        hls.attachMedia(audio);
        
        hls.on(Hls.Events.ERROR, (_, data) => {
          if (data.fatal) {
            console.error("Error HLS Fatal:", { radio: currentSong.name, url: src, type: type, error: data });
            if (data.type === Hls.ErrorTypes.NETWORK_ERROR) hls.startLoad();
            else if (data.type === Hls.ErrorTypes.MEDIA_ERROR) hls.recoverMediaError();
            else {
              setAudioError('Stream HLS no disponible.');
              setIsPlaying(false);
              hls.destroy();
            }
          }
        });
        hlsRef.current = hls;
      } else if (audio.canPlayType('application/vnd.apple.mpegurl')) {
        audio.src = src;
      } else {
        setAudioError('Navegador no soporta HLS.');
      }
    } else {
      audio.setAttribute('type', 'audio/aac'); 
      audio.src = src;
    }

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, [currentSong]);

  // CONTROL PLAY/PAUSE NATIVO
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentSong || currentSong.ytId) return;

    if (isPlaying) {
      const startPlayback = () => {
        audio.play().catch((err) => {
          if (err.name !== 'AbortError') {
            console.warn('Error al iniciar reproducción:', err);
            setAudioError('No se pudo iniciar el audio. Enlace caído o formato no soportado.');
            setIsPlaying(false);
          }
        });
      };

      if (audio.readyState >= 2) startPlayback();
      else audio.addEventListener('canplay', startPlayback, { once: true });
    } else {
      audio.pause();
    }
  }, [isPlaying, currentSong]);

  // CONTROL PARA YOUTUBE
  useEffect(() => {
    if (currentSong?.ytId) {
      try {
        if (isPlaying) {
          ytPlayerRef.current?.internalPlayer?.playVideo();
        } else {
          ytPlayerRef.current?.internalPlayer?.pauseVideo();
        }
      } catch (e) {}
    }
  }, [isPlaying, currentSong]);

  const onYtReady = (event) => {
    ytPlayerRef.current = event.target;
    if (isPlaying) event.target.playVideo();
  };

  const handleAudioError = () => {
    if (currentSong?.ytId) return; 
    console.error("Audio Error Nativo:", { radio: currentSong?.name, url: currentSong?.src, error: audioRef.current?.error });
    setAudioError('Enlace no disponible o formato no compatible.');
    setIsPlaying(false);
  };

  useEffect(() => {
    if (audioRef.current && !currentSong?.ytId) audioRef.current.volume = volume;
  }, [volume, currentSong]);

  const playSong = (song) => {
    if (currentSong?.id === song.id && !currentSong.isRadio) {
      setIsPlaying(p => !p);
      return;
    }
    if (audioRef.current && song.ytId) {
      audioRef.current.pause();
    }
    setCurrentSong(song);
    setIsPlaying(true);
  };

  const playRadio = (radio) => {
    if (!radio.src) return;
    try {
      ytPlayerRef.current?.internalPlayer?.pauseVideo();
    } catch (e) {}
    setCurrentSong({ ...radio, isRadio: true });
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setProgress(audioRef.current.currentTime);
      const dur = audioRef.current.duration;
      setDuration(isFinite(dur) ? dur : 0);
    }
  };

  const nextSong = () => {
    if (!filteredSongs.length) return;
    if (isShuffle) {
      const randomIndex = Math.floor(Math.random() * filteredSongs.length);
      playSong(filteredSongs[randomIndex]);
      return;
    }
    const currentIndex = filteredSongs.findIndex(s => s.id === currentSong?.id);
    const nextIndex = (currentIndex + 1) % filteredSongs.length;
    playSong(filteredSongs[nextIndex]);
  };

  const prevSong = () => {
    if (!filteredSongs.length) return;
    const currentIndex = filteredSongs.findIndex(s => s.id === currentSong?.id);
    const prevIndex = (currentIndex - 1 + filteredSongs.length) % filteredSongs.length;
    playSong(filteredSongs[prevIndex]);
  };

  const handleEnded = () => {
    if (isRepeat) {
      if (currentSong?.ytId && ytPlayerRef.current?.internalPlayer) {
         ytPlayerRef.current.internalPlayer.seekTo(0);
         ytPlayerRef.current.internalPlayer.playVideo();
      } else if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
      }
    } else {
      nextSong();
    }
  };

  const handleSeek = (e) => {
    const time = parseFloat(e.target.value);
    if (currentSong?.ytId && ytPlayerRef.current?.internalPlayer) {
       ytPlayerRef.current.internalPlayer.seekTo(time);
       setProgress(time);
    } else if (audioRef.current) {
      audioRef.current.currentTime = time;
      setProgress(time);
    }
  };

  const formatTime = (time) => {
    if (isNaN(time) || !isFinite(time)) return '0:00';
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1><Music size={24} /> Reproductor Perú</h1>
        <div className="tabs">
          <button className={activeTab === 'songs' ? 'active' : ''} onClick={() => setActiveTab('songs')}>
            <ListMusic size={18} /> Canciones
          </button>
          <button className={activeTab === 'radio' ? 'active' : ''} onClick={() => setActiveTab('radio')}>
            <Radio size={18} /> Radio en Vivo
          </button>
        </div>
      </header>

      {audioError && (
        <div className="audio-error">
          <AlertCircle size={18} />
          {audioError}
        </div>
      )}

      <main className="main-content">
        {activeTab === 'songs' ? (
          <>
            <div className="category-filters">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  className={`filter-btn ${currentCategory === cat.id ? 'active' : ''}`}
                  onClick={() => {
                    setCurrentCategory(cat.id);
                    setCurrentSong(null);
                    setIsPlaying(false);
                  }}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="song-list">
              {filteredSongs.map((song, index) => (
                <div
                  key={song.id}
                  className={`song-item ${currentSong?.id === song.id ? 'playing' : ''}`}
                  onClick={() => playSong(song)}
                >
                  <span className="song-index">{index + 1}</span>
                  <img src={song.cover} alt={song.title} className="song-cover" />
                  <div className="song-info">
                    <span className="song-title">{song.title}</span>
                    <span className="song-artist">{song.artist}</span>
                  </div>
                  <span className="song-duration">
                    {currentSong?.id === song.id && isPlaying ? '▶' : ''}
                  </span>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="radio-grid">
            {radios.map(radio => (
              <div
                key={radio.id}
                className={`radio-card ${currentSong?.id === radio.id ? 'playing' : ''}`}
                onClick={() => playRadio(radio)}
              >
                <Radio size={32} />
                <h3>{radio.name}</h3>
                <p>{radio.frequency || 'En Vivo'}</p>
                {currentSong?.id === radio.id && isPlaying && <span className="live-indicator">● EN VIVO</span>}
              </div>
            ))}
          </div>
        )}
      </main>

      <div className="player-bar">
        {currentSong ? (
          <>
            <div className="player-info">
              {currentSong.cover && <img src={currentSong.cover} alt="" className="player-cover" />}
              <div>
                <div className="player-title">{currentSong.title || currentSong.name}</div>
                <div className="player-artist">{currentSong.artist || currentSong.frequency || 'Radio en vivo'}</div>
              </div>
            </div>

            <div className="player-controls">
              <div className="control-buttons">
                <button onClick={() => setIsShuffle(!isShuffle)} className={isShuffle ? 'active-ctrl' : ''}>
                  <Shuffle size={18} />
                </button>
                <button onClick={prevSong}><SkipBack size={20} /></button>
                <button className="play-pause" onClick={() => setIsPlaying(!isPlaying)}>
                  {isPlaying ? <Pause size={24} /> : <Play size={24} />}
                </button>
                <button onClick={nextSong}><SkipForward size={20} /></button>
                <button onClick={() => setIsRepeat(!isRepeat)} className={isRepeat ? 'active-ctrl' : ''}>
                  <Repeat size={18} />
                </button>
              </div>

              {!currentSong.isRadio && (
                <div className="progress-bar">
                  <span>{formatTime(progress)}</span>
                  <input
                    type="range"
                    min="0"
                    max={duration || 0}
                    value={progress}
                    onChange={handleSeek}
                    className="seek-slider"
                  />
                  <span>{formatTime(duration)}</span>
                </div>
              )}
            </div>

            <div className="volume-control">
              <Volume2 size={18} />
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="volume-slider"
              />
            </div>
          </>
        ) : (
          <div className="player-placeholder">Selecciona una canción o radio</div>
        )}

        <audio
          ref={audioRef}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleTimeUpdate}
          onEnded={handleEnded}
          onError={handleAudioError}
        />

        {currentSong?.ytId && (
          <YouTubeErrorBoundary>
            <YouTubePlayer
              key={currentSong.id}
              videoId={currentSong.ytId}
              isPlaying={isPlaying}
              volume={volume}
              onReady={onYtReady}
              onEnded={handleEnded}
            />
          </YouTubeErrorBoundary>
        )}
      </div>
    </div>
  );
}

export default App;