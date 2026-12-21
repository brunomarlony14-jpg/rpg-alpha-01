/* Visual inventory only: never changes the active combat creature. */
(function(root){
  'use strict';
  async function mount(panel){
    const family=panel.querySelector('#nxVisualFamily');
    const creature=panel.querySelector('#nxVisualCreature');
    const status=panel.querySelector('#nxVisualStatus');
    try{
      const response=await fetch('../assets/data/bestiary-visual-v1.json');
      if(!response.ok)throw Error('HTTP '+response.status);
      const {entries}=await response.json();
      if(!Array.isArray(entries))throw Error('Catálogo inválido');
      const families=[...new Set(entries.map(e=>e.family))];
      family.replaceChildren(...families.map(f=>new Option(f,f)));
      function refresh(){
        creature.replaceChildren(...entries.filter(e=>e.family===family.value).map(e=>new Option(e.name,e.visualRef)));
        show();
      }
      function show(){
        const entry=entries.find(e=>e.visualRef===creature.value);
        status.textContent=entry?'Ficha '+entry.visualRef+' · '+(entry.runtimeStatus==='pending'?'Aguardando sprites':'Consultar disponibilidade no seletor de combate'):'Sem ficha';
      }
      family.onchange=refresh;creature.onchange=show;
      family.disabled=false;creature.disabled=false;refresh();
    }catch(error){status.textContent='Bestiário indisponível. Treino existente preservado.';}
  }
  root.NexorynVisualBrowser={mount};
})(window);
