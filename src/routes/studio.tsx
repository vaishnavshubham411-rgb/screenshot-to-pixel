import { createFileRoute } from '@tanstack/react-router';
import { Studio } from '@/components/sonora/tools';
export const Route = createFileRoute('/studio')({head:()=>({meta:[{title:'SONORA — AutoMix Studio'},{name:'description',content:'Create a visual mix of your favorite records in the SONORA AutoMix studio.'},{property:'og:title',content:'SONORA — AutoMix Studio'},{property:'og:description',content:'Let one good record find the next.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Studio});
