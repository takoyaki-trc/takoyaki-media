let ready;
export function activitySchema(env){
 return ready ||= env.DB.batch([
  env.DB.prepare("CREATE TABLE IF NOT EXISTS chronicle_activity(player_id TEXT PRIMARY KEY,last_seen INTEGER NOT NULL)"),
  env.DB.prepare("INSERT OR IGNORE INTO chronicle_activity VALUES ('rollout',unixepoch())")
 ]).catch(err=>{ready=null;throw err});
}
export function touch(env,id){
 return env.DB.prepare("INSERT INTO chronicle_activity VALUES (?,unixepoch()) ON CONFLICT(player_id) DO UPDATE SET last_seen=excluded.last_seen WHERE last_seen<=unixepoch()-30").bind(id).run();
}
const age="(unixepoch()-COALESCE((SELECT last_seen FROM chronicle_activity WHERE player_id=l.seller_id),(SELECT last_seen FROM chronicle_activity WHERE player_id='rollout')))";
export const away408=age+">=604800",open408=age+"<1209600";
export const canList408="((SELECT COUNT(*) FROM market_listings WHERE seller_id=?)+(SELECT COUNT(*) FROM official_market_escrow WHERE seller_id=? AND status='active')) < (SELECT CASE WHEN MAX(price)>=330000 THEN 10 WHEN MAX(price)>=145000 THEN 8 WHEN MAX(price)>=65000 THEN 6 WHEN MAX(price)>=25000 THEN 4 WHEN MAX(price)>=5000 THEN 3 ELSE 2 END FROM market_skin_owned WHERE settled=1 AND player_id=?)";
