// Local session counters, not Firestore billing. No user data or telemetry
// document is written; rule-dependent/internal SDK reads are not observable.
export class Performance801 {
 constructor(){this.reset();}
 reset(){this.started=Date.now();this.reads=0;this.snapshotDocs=0;this.writes=0;this.transactions=0;this.attempts=0;this.failures=0;this.ms=0;this.lastMs=0;this.groups=0;this.groupItems=0;this.groupConfirmed=0;this.legacyBatches=0;this.watchers=0;this.renderCount=0;this.renderMs=0;}
 read(n=1){this.reads+=n;}
 snapshot(s){if(s.metadata?.fromCache)return;this.snapshotDocs+=typeof s.docChanges==="function"?s.docChanges().length:1;}
 transaction(ms,ok,writes=0){this.transactions++;this.ms+=ms;this.lastMs=ms;if(ok)this.writes+=writes;else this.failures++;}
 group(requested,confirmed){this.groups++;this.groupItems+=requested;this.groupConfirmed+=confirmed;}
 legacyLottery(){this.legacyBatches++;}
 render(ms){this.renderCount++;this.renderMs+=ms;}
 report(){return {reads:this.reads,snapshotDocs:this.snapshotDocs,writes:this.writes,transactions:this.transactions,attempts:this.attempts,failures:this.failures,averageMs:this.transactions?Math.round(this.ms/this.transactions):0,lastMs:Math.round(this.lastMs),groups:this.groups,groupItems:this.groupItems,groupConfirmed:this.groupConfirmed,legacyBatches:this.legacyBatches,watchers:this.watchers,renderCount:this.renderCount,averageRenderMs:this.renderCount?Math.round(this.renderMs/this.renderCount):0,minutes:Math.floor((Date.now()-this.started)/60000)};}
}
