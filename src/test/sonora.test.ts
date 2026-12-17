import {beforeEach,describe,expect,it} from 'vitest';
import {useSonora,clampGain,albums} from '@/components/sonora/store';
const initial=useSonora.getState();
beforeEach(()=>useSonora.setState(initial,true));
describe('SONORA preview controls',()=>{
 it('keeps EQ gain inside minus 12 to plus 12 dB with fine steps',()=>{expect(clampGain(-30)).toBe(-12);expect(clampGain(30)).toBe(12);expect(clampGain(2.6)).toBe(2.5);useSonora.getState().setGain(0,20);expect(useSonora.getState().gains[0]).toBe(12);});
 it('advances simulated progress only during playback',()=>{useSonora.getState().tick();expect(useSonora.getState().progress).toBe(118);useSonora.getState().togglePlay();useSonora.getState().tick();expect(useSonora.getState().progress).toBe(119);});
 it('uses queued records for next playback and consumes the queue',()=>{useSonora.getState().next(1);expect(useSonora.getState().selected).toBe(1);expect(useSonora.getState().queue).toEqual([2,3]);expect(useSonora.getState().progress).toBe(0);});
 it('repeats the current record when repeat is on',()=>{useSonora.setState({playing:true,repeat:true,progress:albums[0]!.duration});useSonora.getState().tick();expect(useSonora.getState().selected).toBe(0);expect(useSonora.getState().progress).toBe(0);});
 it('favorites toggle without duplicates',()=>{useSonora.getState().like(0);expect(useSonora.getState().liked).toEqual([0]);useSonora.getState().like(0);expect(useSonora.getState().liked).toEqual([]);});
 it('creates playlists and adds songs without duplicates',()=>{useSonora.getState().createPlaylist('  Evening records  ');useSonora.getState().addToPlaylist('Evening records',2);useSonora.getState().addToPlaylist('Evening records',2);expect(useSonora.getState().playlists.at(-1)).toEqual({name:'Evening records',songs:[2]});});
 it('saves an independent snapshot of listening controls',()=>{useSonora.getState().savePreset();useSonora.getState().setGain(0,1);expect(useSonora.getState().presets[0]?.gains[0]).toBe(4);expect(useSonora.getState().presets[0]?.width).toBe(128);});
 it('keeps recent records unique in most recent order',()=>{useSonora.getState().select(1);useSonora.getState().select(2);useSonora.getState().select(1);expect(useSonora.getState().history).toEqual([1,2]);});
});
