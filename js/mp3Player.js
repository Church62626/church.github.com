// ============================================
// Spotify-like MP3 Player - Full Page
// ============================================

const MP3Player = {
    audio: null,
    playlist: [],
    filteredPlaylist: [],
    currentIndex: 0,
    isPlaying: false,
    isShuffle: false,
    repeatMode: 'none',
    volume: 0.7,

    init() {
        this.audio = new Audio();
        this.audio.volume = this.volume;
        this.loadPlaylist();
        this.setupEventListeners();
        this.renderPlaylist();
        console.log('MP3 Player loaded', this.playlist.length, 'hymns');
    },

    loadPlaylist() {
        // All MP3 files from Hymns.mp3 folder
        const files = [
            // C series (Christ)
            'C 273','C 276','C 330','C 392','C 393','C 438','C 444','C 468','C 526','C 757','C 773',
            // F series
            'F 01','F 02',
            // Ns series (New Song)
            'Ns 6','Ns 12','Ns 17','Ns 19','Ns 21','Ns 25','Ns 26','Ns 26 all','Ns 28',
            'Ns 33','Ns 46','Ns 97','Ns 99','Ns 102','Ns 110','Ns 118','Ns 143','Ns 151','Ns 158',
            'Ns 163','Ns 164','Ns 180','Ns 180 all','Ns 211','Ns 226','Ns 285','Ns 290','Ns 292',
            'Ns 307','Ns 309','Ns 321','Ns 351','Ns 352','Ns 359','Ns 361','Ns 362','Ns 367',
            'Ns 476','Ns 501','Ns 506','Ns 511','Ns 512','Ns 513','Ns 514','Ns 540','Ns 551',
            'Ns 552','Ns 565','Ns 566','Ns 575','Ns 576','Ns 582',
            // U series (Urdu) - ALL files
            'U 1','U 11','U 12','U 13','U 15','U 16','U 17','U 18','U 19',
            'U 101','U 104','U 105','U 106','U 110','U 112','U 116','U 117','U 120',
            'U 124','U 127','U 128','U 132','U 133','U 134','U 140','U 152','U 154','U 156','U 158',
            'U 160','U 163','U 169','U 170','U 171','U 172','U 175','U 176','U 177','U 179','U 180',
            'U 185','U 189','U 190','U 191','U 193',
            'U 1003','U 1006','U 1007','U 1008','U 1009','U 1017','U 1024','U 1025',
            'U 1051','U 1052','U 1058','U 1070','U 1079','U 1080','U 1081','U 1084',
            'U 1097','U 1104','U 1107','U 1111','U 1112','U 1113','U 1119',
            'U 1137','U 1141','U 1143','U 1144','U 1145','U 1150','U 1151','U 1153','U 1154','U 1158',
            'U 1159','U 1159 all','U 1163','U 1164','U 1170','U 1174','U 1191','U 1199',
            'U 1214','U 1219','U 1221','U 1222','U 1224','U 1226','U 1229','U 1230',
            'U 1232','U 1233','U 1237','U 1240','U 1243','U 1248','U 1251','U 1252','U 1255',
            'U 1268','U 1273','U 1275','U 1281','U 1287','U 1295',
            'U 1306','U 1307','U 1308','U 1314','U 1315','U 1318','U 1325','U 1349','U 1352','U 1353','U 1358'
        ];

        this.playlist = files.map((name, i) => {
            const isNs = name.startsWith('Ns');
            const isU = name.startsWith('U');
            return {
                id: i,
                title: name,
                file: 'Hymns.mp3/' + name + '.mp3',
                number: isNs ? name.replace('Ns ', '') : (isU ? name.replace('U ', 'U') : name.replace('C ', '')),
                source: isNs ? 'New Song' : (isU ? 'Urdu' : 'Christ')
            };
        });
        this.filteredPlaylist = [...this.playlist];
    },

    renderPlaylist(items) {
        const list = document.getElementById('mp3Playlist');
        const tracks = items || this.filteredPlaylist;
        list.innerHTML = tracks.map((track, i) => `
            <div class="playlist-item ${track.id === this.currentIndex ? 'active' : ''}" 
                 data-index="${track.id}" onclick="MP3Player.playTrack(${track.id})">
                <span class="playlist-num">${i + 1}</span>
                <div class="playlist-info">
                    <div class="playlist-title">${track.title}</div>
                    <div class="playlist-source">${track.source}</div>
                </div>
                <span class="playlist-icon">🎵</span>
            </div>
        `).join('');
        document.getElementById('totalCount').textContent = tracks.length + ' hymns';
    },

    setupEventListeners() {
        document.getElementById('mp3Play')?.addEventListener('click', () => this.togglePlay());
        document.getElementById('mp3Next')?.addEventListener('click', () => this.next());
        document.getElementById('mp3Prev')?.addEventListener('click', () => this.prev());
        document.getElementById('mp3Shuffle')?.addEventListener('click', () => this.toggleShuffle());
        document.getElementById('mp3Repeat')?.addEventListener('click', () => this.toggleRepeat());
        document.getElementById('mp3VolumeBtn')?.addEventListener('click', () => this.toggleMute());
        document.getElementById('mp3VolumeSlider')?.addEventListener('input', (e) => { this.volume = e.target.value; this.audio.volume = e.target.value; this.updateVolumeIcon(); });
        document.getElementById('mp3SpeedBtn')?.addEventListener('click', () => this.cycleSpeed());
        document.getElementById('mp3ProgressBar')?.addEventListener('click', (e) => this.seek(e));

        // Search
        document.getElementById('mp3Search')?.addEventListener('input', (e) => {
            const q = e.target.value.toLowerCase().trim();
            if (!q) { this.filteredPlaylist = [...this.playlist]; }
            else { this.filteredPlaylist = this.playlist.filter(t => t.title.toLowerCase().includes(q) || t.number.toLowerCase().includes(q)); }
            this.renderPlaylist();
        });

        this.audio.addEventListener('timeupdate', () => this.updateProgress());
        this.audio.addEventListener('ended', () => this.handleEnd());
        this.audio.addEventListener('loadedmetadata', () => this.updateDuration());

        // Keyboard
        document.addEventListener('keydown', (e) => {
            if (e.target.tagName === 'INPUT') return;
            if (e.code === 'Space') { e.preventDefault(); this.togglePlay(); }
            if (e.code === 'ArrowRight') { e.preventDefault(); this.seekRel(5); }
            if (e.code === 'ArrowLeft') { e.preventDefault(); this.seekRel(-5); }
            if (e.code === 'ArrowUp') { e.preventDefault(); this.adjVol(0.1); }
            if (e.code === 'ArrowDown') { e.preventDefault(); this.adjVol(-0.1); }
            if (e.code === 'KeyN') this.next();
            if (e.code === 'KeyP') this.prev();
        });
    },

    playTrack(id) {
        const track = this.playlist[id];
        if (!track) return;
        this.currentIndex = id;
        this.audio.src = track.file;
        this.audio.play().catch(err => {
            console.error('Audio play error:', err);
            alert('Could not play audio. Please check if the file exists: ' + track.file);
        });
        this.isPlaying = true;
        this.updateUI();
        this.renderPlaylist();
    },

    togglePlay() {
        if (!this.audio.src) { this.playTrack(0); return; }
        if (this.isPlaying) { this.audio.pause(); this.isPlaying = false; }
        else { this.audio.play().catch(err => console.error('Play error:', err)); this.isPlaying = true; }
        this.updateUI();
    },

    next() {
        if (!this.playlist.length) return;
        let i = this.isShuffle ? Math.floor(Math.random() * this.playlist.length) : (this.currentIndex + 1) % this.playlist.length;
        this.playTrack(i);
    },

    prev() {
        if (!this.playlist.length) return;
        if (this.audio.currentTime > 3) { this.audio.currentTime = 0; return; }
        let i = this.isShuffle ? Math.floor(Math.random() * this.playlist.length) : (this.currentIndex - 1 + this.playlist.length) % this.playlist.length;
        this.playTrack(i);
    },

    toggleShuffle() { this.isShuffle = !this.isShuffle; document.getElementById('mp3Shuffle')?.classList.toggle('active', this.isShuffle); },

    toggleRepeat() {
        const modes = ['none', 'all', 'one'];
        this.repeatMode = modes[(modes.indexOf(this.repeatMode) + 1) % 3];
        const btn = document.getElementById('mp3Repeat');
        if (this.repeatMode === 'none') { btn.textContent = '🔁'; btn?.classList.remove('active'); }
        else if (this.repeatMode === 'all') { btn.textContent = '🔁'; btn?.classList.add('active'); }
        else { btn.textContent = '🔂'; btn?.classList.add('active'); }
    },

    handleEnd() {
        if (this.repeatMode === 'one') { this.audio.currentTime = 0; this.audio.play(); }
        else if (this.repeatMode === 'all') this.next();
        else if (this.currentIndex < this.playlist.length - 1) this.next();
        else { this.isPlaying = false; this.updateUI(); }
    },

    toggleMute() {
        if (this.audio.volume > 0) { this._prevVol = this.audio.volume; this.audio.volume = 0; document.getElementById('mp3VolumeSlider').value = 0; }
        else { this.audio.volume = this._prevVol || 0.7; document.getElementById('mp3VolumeSlider').value = this._prevVol || 0.7; }
        this.updateVolumeIcon();
    },

    updateVolumeIcon() {
        const btn = document.getElementById('mp3VolumeBtn');
        if (this.audio.volume === 0) btn.textContent = '🔇';
        else if (this.audio.volume < 0.5) btn.textContent = '🔉';
        else btn.textContent = '🔊';
    },

    adjVol(d) { const v = Math.max(0, Math.min(1, this.audio.volume + d)); this.audio.volume = v; document.getElementById('mp3VolumeSlider').value = v; this.updateVolumeIcon(); },

    cycleSpeed() {
        const speeds = [0.5, 0.75, 1, 1.25, 1.5, 2];
        let i = speeds.indexOf(this.audio.playbackRate);
        if (i === -1) i = 2;
        this.audio.playbackRate = speeds[(i + 1) % speeds.length];
        document.getElementById('mp3SpeedBtn').textContent = this.audio.playbackRate + 'x';
    },

    seek(e) {
        const bar = document.getElementById('mp3ProgressBar');
        const r = bar.getBoundingClientRect();
        this.audio.currentTime = ((e.clientX - r.left) / r.width) * this.audio.duration;
    },

    seekRel(s) { this.audio.currentTime = Math.max(0, Math.min(this.audio.duration, this.audio.currentTime + s)); },

    updateProgress() {
        const c = this.audio.currentTime, d = this.audio.duration;
        if (d) { const p = (c / d) * 100; document.getElementById('mp3ProgressFill').style.width = p + '%'; document.getElementById('mp3ProgressHandle').style.left = p + '%'; document.getElementById('mp3CurrentTime').textContent = this.fmt(c); }
    },

    updateDuration() { document.getElementById('mp3TotalTime').textContent = this.fmt(this.audio.duration); },

    fmt(s) { if (isNaN(s)) return '0:00'; return Math.floor(s / 60) + ':' + Math.floor(s % 60).toString().padStart(2, '0'); },

    updateUI() {
        document.getElementById('mp3PlayIcon').textContent = this.isPlaying ? '⏸️' : '▶️';
        if (this.playlist[this.currentIndex]) {
            const t = this.playlist[this.currentIndex];
            document.getElementById('mp3TrackTitle').textContent = t.title;
            document.getElementById('mp3TrackSource').textContent = t.source + ' Hymn';
            document.getElementById('artworkNumber').textContent = t.number;
            document.getElementById('nowPlayingInfo').textContent = '▶ Playing: ' + t.title;
        }
    }
};

document.addEventListener('DOMContentLoaded', () => MP3Player.init());
</arg_value>
<task_progress>
- [x] Create GitHub backend server.js
- [x] Create package.json
- [x] Create meetings.json, trainings.json, conferences.json
- [x] Update data.js to load from JSON files
- [x] Update services.js EventService
- [x] Initialize EventService in app.js
- [x] Create mp3.html (Spotify-like page)
- [x] Create mp3Player.css styles
- [x] Create mp3Player.js logic with search
- [x] Simplified premiumPlayer.js to open mp3.html
- [x] Updated PDF viewer with in-browser iframe
- [x] Fixed MP3 playback - added all 100+ files
- [ ] Test all features
</arg_value>
</tool_call>