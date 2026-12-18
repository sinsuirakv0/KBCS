import {crc32} from '../../../studio-pack-zip.js';

// 元画像や端末情報は含めない。比較用キャンバスの画素を変更せず、非公式の画像であることを残す。
export async function markPng(blob){
  const sign=new Uint8Array(await blob.slice(0,8).arrayBuffer());
  const header=new Uint8Array(await blob.slice(8,16).arrayBuffer());
  const end=new Uint8Array(await blob.slice(-12).arrayBuffer());
  if(blob.size<45||sign.join()!=='137,80,78,71,13,10,26,10'||header.join()!=='0,0,0,13,73,72,68,82'||end.join()!=='0,0,0,0,73,69,78,68,174,66,96,130'){
    throw Error('PNGを作れませんでした。出力倍率を下げてください。');
  }
  const data=new TextEncoder().encode('iTXtComment\0\0\0ja\0コメント\0Kenkou Battle Cats Simulator 非公式・作成画像。実際の会員情報ではありません。');
  const chunk=new Uint8Array(data.length+8);
  const view=new DataView(chunk.buffer);
  view.setUint32(0,data.length-4);
  chunk.set(data,4);
  view.setUint32(data.length+4,crc32(data));
  return new Blob([blob.slice(0,33),chunk,blob.slice(33)],{type:'image/png'});
}

export async function savePng(canvas,mode){
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
  if(!blob)throw Error('PNGを作れませんでした。出力倍率を下げてください。');
  const url=URL.createObjectURL(await markPng(blob));
  try{
    const link=document.createElement('a');
    link.href=url;
    link.download='KBCS-unofficial-club-'+mode+'-'+canvas.width+'x'+canvas.height+'.png';
    document.body.append(link);
    link.click();
    link.remove();
  }finally{setTimeout(()=>URL.revokeObjectURL(url),30000);}
}
