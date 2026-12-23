// Explicitly retire cards exceeding their current rarity budget. Missing metadata is not proof of old format.
const budget={N:2000,R:4000,SR:6000,UR:8000,LR:10000};
export function retiredCreator(meta,rarity){const a=Number(meta?.attack),d=Number(meta?.defense),n=budget[rarity];return !!n&&Number.isFinite(a)&&Number.isFinite(d)&&a>0&&d>0&&a+d>n}
export function notRetired(alias="c"){
 const field=x=>`CAST(json_extract(${alias}.card_data,'$.cardMeta.${x}') AS REAL)`;
 const a=field("attack"),d=field("defense");
 return `NOT COALESCE((${a}>0 AND ${d}>0 AND ${a}+${d}>CASE ${alias}.rarity WHEN 'N' THEN 2000 WHEN 'R' THEN 4000 WHEN 'SR' THEN 6000 WHEN 'UR' THEN 8000 WHEN 'LR' THEN 10000 ELSE NULL END),0)`;
}
