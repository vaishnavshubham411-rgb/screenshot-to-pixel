import { createFileRoute } from '@tanstack/react-router';
import { Workspace } from '@/components/sonora/workspace';
export const Route = createFileRoute('/collection')({
 head: () => ({meta:[{title:'SONORA — Your Collection'},{name:'description',content:'Your Collection in your personal vintage hi-fi listening space.'},{property:'og:title',content:'SONORA — Your Collection'},{property:'og:description',content:'Your music. Your room. Your sound.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component: () => <Workspace mode="collection"/>,
});
