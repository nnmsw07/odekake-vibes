// Directory availability shares the same date rules as recommendation and plan generation.
(function(root){
  'use strict';
  const reason=root.OdekakeRecommender.availabilityConstraintReason;
  function available(element,date=new Date()){
    const raw=element?.dataset?.availability;
    return !raw||!reason(JSON.parse(raw),{currentDate:date});
  }
  root.KibunDirectoryAvailability={available};
  const warnings=[...document.querySelectorAll('[data-availability-warning]')];
  if(warnings.length){
    function renderWarnings(){for(const warning of warnings)warning.hidden=available(warning);}
    document.addEventListener('visibilitychange',renderWarnings);
    root.setInterval(renderWarnings,60000);
    renderWarnings();
  }
  // The Japanese static directory is an archival link index. Hide closed entries
  // by default, but let readers explicitly browse archival entries.
  const list=document.getElementById('spotDirectoryList');
  const toggle=document.getElementById('includeUnavailable');
  const count=document.getElementById('directoryActiveCount');
  if(list&&toggle&&count){
    function render(){
      const now=new Date();let n=0;
      for(const item of list.querySelectorAll('li')){
        item.hidden=!toggle.checked&&!available(item,now);
        if(!item.hidden)n++;
      }
      count.textContent=n+'スポット';
    }
    toggle.addEventListener('change',render);
    document.addEventListener('visibilitychange',render);
    root.setInterval(render,60000);
    render();
  }
})(window);
