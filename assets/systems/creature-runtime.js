/* Shared creature runtime — NEXORYN 0.5.4. No sprite or save changes. */
(function(root){
  'use strict';
  const wild = Object.freeze({heightRatio:.78, attackHitMs:2000/12, hurtMs:4000/15});
  function walkDirection(previous,x,y){
    const horizontal=previous==='left'||previous==='right';
    const useHorizontal=horizontal?Math.abs(y)<=Math.abs(x)*1.2:Math.abs(x)>Math.abs(y)*1.2;
    return useHorizontal?(x<0?'left':'right'):(y<0?'up':'down');
  }
  // Use actual displacement, not intended velocity, for animation.
  function walkState(previous,actor,ox,oy){
    const x=actor.x-ox,y=actor.y-oy;
    return x*x+y*y>.000001?{dir:walkDirection(previous,x,y),action:'walk'}:{dir:previous,action:'idle'};
  }
  const locked=m=>m.ravok&&(m.phase==='charge'||m.phase==='prepare');
  const heroGap=m=>m.ravok?48:m.elite?48:m.soldier?45:38;
  function pushFromHero(actor,hero,gap,move){
    const dx=actor.x-hero.x,dy=actor.y-hero.y,sq=dx*dx+dy*dy;
    if(sq>=gap*gap)return false;
    const d=Math.sqrt(sq),ux=d>0?dx/d:1,uy=d>0?dy/d:0;
    const push=gap-d,ox=actor.x,oy=actor.y;
    move(actor,ux*push,uy*push);
    // If the outward direction is obstructed, try lateral sliding without
    // moving the player or bypassing the environment collision function.
    const remaining=()=>((actor.x-hero.x)**2+(actor.y-hero.y)**2);
    if(remaining()<gap*gap-.01 && remaining()<sq+1){
      move(actor,-uy*push,ux*push);
      if(remaining()<sq+1)move(actor,uy*push*2,-ux*push*2);
    }
    return actor.x!==ox||actor.y!==oy;
  }
  function separate(actors,hero,move,dodging){
    for(let pass=0;pass<4;pass++){
      let changed=false;
      for(let i=0;i<actors.length;i++){
        const a=actors[i];
        if(!dodging&&!locked(a))changed=pushFromHero(a.sprite,hero,heroGap(a),move)||changed;
        for(let j=i+1;j<actors.length;j++){
          const b=actors[j],o=a.sprite,q=b.sprite;
          const dx=o.x-q.x,dy=o.y-q.y,sq=dx*dx+dy*dy;
          if(sq>=54*54)continue;
          const ac=locked(a),bc=locked(b);if(ac&&bc)continue;
          const d=Math.sqrt(sq),ux=d>0?dx/d:1,uy=d>0?dy/d:0,push=(54-d)*.5;
          const ox=o.x,oy=o.y,qx=q.x,qy=q.y;
          if(!ac)move(o,ux*push*(bc?2:1),uy*push*(bc?2:1));
          if(!bc)move(q,-ux*push*(ac?2:1),-uy*push*(ac?2:1));
          if(o.x!==ox||o.y!==oy||q.x!==qx||q.y!==qy)changed=true;
        }
      }
      if(!changed)break;
    }
    // Prioritize clearance for the hero over enemy/enemy clearance.
    if(!dodging)for(const m of actors)if(!locked(m))pushFromHero(m.sprite,hero,heroGap(m),move);
  }
  const api=Object.freeze({wild,walkState,walkDirection,pushFromHero,separate});
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.NexorynCreatures=api;
})(globalThis);
