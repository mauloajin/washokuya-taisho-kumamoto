import "./google-name.css";
import './globals.css';
import {site} from './data';
const originalMetadata={metadataBase:new URL(site),verification:{google:"ayHXvvh7MAYyEd0yabm5xYrI98qeN_1bfcLkvUPkbrM"},title:'和食家たい勝｜熊本・花畑町の馬しゃぶ鍋、馬刺しと日本料理',description:'熊本市・花畑町の和食家たい勝。特製味噌だしの馬しゃぶ鍋をはじめ、馬刺し、季節の海鮮、熊本の郷土料理を。個室での宴会・接待・記念日や貸切のご相談、会席の予約条件、営業時間・アクセスをご案内。',alternates:{canonical:site+'/'},robots:{index:true,follow:true},openGraph:{type:'website',locale:'ja_JP',url:site+'/',siteName:'和食家たい勝',title:'和食家たい勝｜熊本・花畑町で味わう味噌だし馬しゃぶ鍋',description:'馬しゃぶ鍋、馬刺し、海鮮と熊本の郷土料理。',images:[{url:'/images/shabu-course.jpg',width:1200,height:1092,alt:'和食家たい勝の馬しゃぶ鍋会席'}]},twitter:{card:'summary_large_image'}};
export default function Layout({children}){return <html lang="ja"><body>{children}</body></html>}

export const metadata = {...originalMetadata, title:"和食家たい勝", openGraph:{...originalMetadata.openGraph,title:"和食家たい勝"},twitter:{...originalMetadata.twitter,title:"和食家たい勝"}};
