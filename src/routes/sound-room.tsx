import { createFileRoute } from '@tanstack/react-router';
import { Workspace } from '@/components/sonora/workspace';
export const Route = createFileRoute('/sound-room')({
 head: () => ({meta:[{title:'SONORA — Sound Room'},{name:'description',content:'Sound Room in your personal vintage hi-fi listening space.'},{property:'og:title',content:'SONORA — Sound Room'},{property:'og:description',content:'Your music. Your room. Your sound.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component: () => <Workspace mode="sound"/>,
});
