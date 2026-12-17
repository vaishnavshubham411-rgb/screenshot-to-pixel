import { create } from 'zustand';
import red from '@/assets/red-valleys.webp.asset.json';
import hikari from '@/assets/hikari.webp.asset.json';
import salt from '@/assets/salt-field.webp.asset.json';
import elma from '@/assets/elma.webp.asset.json';
export type RecordAlbum = { id: number; title: string; artist: string; year: number; genre: string; tracks: number; cover: string; song: string; duration: number };
export const albums: RecordAlbum[] = [
 { id: 0, title: 'Red Valleys', artist: 'Aster', year: 1974, genre: 'Indie / Folk Rock', tracks: 10, cover: red.url, song: 'Somewhere Slow', duration: 276 },
 { id: 1, title: 'Hikari', artist: 'Third Season', year: 1982, genre: 'Psych Folk', tracks: 8, cover: hikari.url, song: 'Mountain Morning', duration: 242 },
 { id: 2, title: 'Salt Field', artist: 'Horizon Line', year: 1978, genre: 'Ambient', tracks: 12, cover: salt.url, song: 'Golden Hour', duration: 318 },
 { id: 3, title: 'Elma', artist: 'Still, Always', year: 1991, genre: 'Chamber Pop', tracks: 9, cover: elma.url, song: 'Autumn Letters', duration: 204 },
];
export const clampGain = (value: number) => Math.max(-12, Math.min(12, Math.round(value * 2) / 2));
export const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
export const profileGains: Record<string, number[]> = { Studio: [0, 0, 0, 0], Vinyl: [4, 0, 2.5, 1.5], Concert: [5, -2, 4, 3] };
type State = {
 selected: number; history: number[]; repeat: boolean; playing: boolean; progress: number; liked: number[]; queue: number[]; profile: string; gains: number[]; width: number; crossfeed: boolean; warmth: boolean; tool: string | null; notice: string; presets: {name: string; gains: number[]; width: number; crossfeed: boolean; warmth: boolean}[]; playlists: {name: string; songs: number[]}[]; imported: string[]; reduceMotion: boolean;
 select: (id: number) => void; togglePlay: () => void; next: (direction: number) => void; seek: (value: number) => void; tick: () => void; like: (id: number) => void; addQueue: (id: number) => void; setProfile: (name: string) => void; setGain: (index: number, value: number) => void; setWidth: (value: number) => void; toggle: (key: 'crossfeed' | 'warmth' | 'reduceMotion' | 'repeat') => void; open: (tool: string | null) => void; notify: (notice: string) => void; savePreset: () => void; createPlaylist: (name: string) => void; addToPlaylist: (name: string, id: number) => void; importFiles: (names: string[]) => void;
};
export const useSonora = create<State>((set, get) => ({
 selected: 0, history: [], repeat: false, playing: false, progress: 118, liked: [], queue: [1, 2, 3], profile: 'Vinyl', gains: [4, 0, 2.5, 1.5], width: 128, crossfeed: true, warmth: true, tool: null, notice: '', presets: [], playlists: [{name: 'Sunday, slowly', songs: [0, 1, 3]}], imported: [], reduceMotion: false,
 select: (id) => set(s => ({ selected: id, progress: 0, history: [id,...s.history.filter(n=>n!==id)] })),
 togglePlay: () => set(s => ({playing: !s.playing, history: [s.selected,...s.history.filter(n=>n!==s.selected)]})),
 next: (direction) => set(s => {const queued = direction > 0 ? s.queue[0] : undefined; const id = queued ?? (s.selected + direction + albums.length) % albums.length; return {selected:id, progress:0, queue:queued===undefined?s.queue:s.queue.slice(1), history:[id,...s.history.filter(n=>n!==id)]};}),
 seek: (value) => set({progress: Math.max(0, Math.min(albums[get().selected]?.duration ?? 276, value))}),
 tick: () => { const s = get(); if (s.playing) { const end = albums[s.selected]?.duration ?? 276; if(s.progress >= end) {if(s.repeat)set({progress:0});else s.next(1);} else set({progress: s.progress + 1}); } },
 like: (id) => set(s => ({liked: s.liked.includes(id) ? s.liked.filter(n => n !== id) : [...s.liked, id]})),
 addQueue: (id) => set(s => ({queue: [...s.queue, id], notice: 'Added to your queue'})),
 setProfile: (name) => set({profile: name, gains: [...(profileGains[name] ?? profileGains['Studio'] ?? [])]}),
 setGain: (index, value) => set(s => ({gains: s.gains.map((v, i) => i === index ? clampGain(value) : v)})),
 setWidth: (value) => set({width: Math.max(50, Math.min(150, value))}),
 toggle: (key) => set(s => ({[key]: !s[key]})),
 open: (tool) => set({tool}), notify: (notice) => set({notice}),
 savePreset: () => set(s => ({presets: [...s.presets, {name: `${s.profile} ${s.presets.length + 1}`, gains: [...s.gains], width: s.width, crossfeed: s.crossfeed, warmth: s.warmth}], notice: 'Your listening preset is saved for this session'})),
 createPlaylist: (name) => { if(name.trim()) set(s => ({playlists: [...s.playlists, {name: name.trim(), songs: []}], notice: 'Playlist created'})); },
 addToPlaylist: (name, id) => set(s => ({playlists: s.playlists.map(p => p.name === name ? {...p, songs: [...new Set([...p.songs, id])]} : p), notice: 'Added to playlist'})),
 importFiles: (names) => set(s => ({imported: [...s.imported, ...names], notice: `${names.length} files added to the preview library`})),
}));
