import { createFileRoute } from '@tanstack/react-router';
import { Workspace } from '@/components/sonora/workspace';
export const Route = createFileRoute('/')({
 head: () => ({meta:[{title:'SONORA — The Record Shop'},{name:'description',content:'Browse a lovingly curated record collection. Your own vintage hi-fi listening experience.'},{property:'og:title',content:'SONORA — The Record Shop'},{property:'og:description',content:'Find your record. Set the mood. Let the rest of the world wait.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component: () => <Workspace/>,
});
