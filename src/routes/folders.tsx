import { createFileRoute } from '@tanstack/react-router';
import { Workspace } from '@/components/sonora/workspace';
export const Route = createFileRoute('/folders')({
 head: () => ({meta:[{title:'SONORA — Your Music Folders'},{name:'description',content:'Your Music Folders in your personal vintage hi-fi listening space.'},{property:'og:title',content:'SONORA — Your Music Folders'},{property:'og:description',content:'Your music. Your room. Your sound.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component: () => <Workspace mode="folders"/>,
});
