function parse(s){s=s.trim().replace('−','-');
 if(/^-?\d{1,3}(,\d{3})+(\.\d*)?$/.test(s))s=s.replace(/,/g,'');
 return /^-?(\d+\.?\d*|\.\d+)$/.test(s)?Number(s):NaN}
function fmt(v){if(Math.abs(v)<1e-9)return '0';
 return String(Math.abs(v)>=1?Number(v.toFixed(3)):Number(v.toPrecision(4)))}
