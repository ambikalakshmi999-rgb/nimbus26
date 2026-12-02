let selected;
let host = false;
function render() {
  const grouped = Map.groupBy(rows('checks'), row => row.data.Target);
  if (!grouped.has(selected)) selected = grouped.keys().next().value;
  $('#targets').innerHTML = '<h2>Inventory</h2>' + [...grouped].map(([target,checks],i) =>
    '<button data-target="'+i+'" aria-pressed="'+(!host && selected===target)+'">'+escape(target)+
    ' <small>'+escape(checks[0].data.Status)+'</small></button>').join('') +
    '<button id="host" aria-pressed="'+host+'">Monitoring host</button>' + actionButton('probe','Check endpoint');
  $('#host').onclick = () => { host = true; render(); $('#host').focus(); };
  [...$('#targets').querySelectorAll('[data-target]')].forEach((button,i) => button.onclick = () => {
    host = false; selected = [...grouped.keys()][i]; render(); $('[data-target="'+i+'"]').focus();
  });
  const checks = grouped.get(selected) || [];
  $('#telemetry').innerHTML = host ? hostReadout() : checks.length ? endpoint(checks) :
    '<h2>No endpoint observations</h2><p>Use a configured endpoint alias to record the first check.</p>';
}
function endpoint(checks) {
  const healthy = checks.filter(row => row.data.Status === 'Healthy').length;
  return '<h2>'+escape(selected)+'</h2><strong class="readout">'+escape(checks[0].data.Status)+'</strong><p>'+
    healthy+' healthy of '+checks.length+' recorded checks</p><ul class="signal" aria-label="Most recent 48 observations, oldest first">' +
    checks.slice(0,48).reverse().map(({data}) => '<li class="'+(data.Status==='Healthy'?'':'down')+
      '" title="'+escape(displayTime(data.Time)+' · '+data.Status)+'"></li>').join('')+'</ul><ol class="history">' +
    checks.slice(0,20).map(({data}) => '<li>'+escape(displayTime(data.Time)+' · '+data.Response+' · '+data['Latency ms']+' ms')+'</li>').join('')+'</ol>';
}
function hostReadout() {
  return '<h2>Monitoring host</h2>'+actionButton('snapshot','Capture host snapshot')+
    rows('host').slice(0,20).map(({data}) => '<p>'+escape(data.Host+' · '+displayTime(data.Time)+' · memory '+
      data['Memory %']+'% · load '+data['Load average']+' · uptime '+data['Uptime hrs']+' h')+'</p>').join('');
}
