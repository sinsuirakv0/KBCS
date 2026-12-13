import {deferActionPreview} from './deferred-action-preview.js';

// ローカル版の既存呼出と同じ引数を保ち、遅延初期化と再試行は共通の入口へ集約する。
export function mountDetailActionPreview(panel,read,kind='unit'){
  return deferActionPreview(panel,read,{kind});
}
