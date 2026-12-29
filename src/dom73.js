// Update in place; keep the clicked element, selection and expanded details.
const key=n=>n?.nodeType===1?(n.id||["data-action","data-id","data-page","data-tab","data-quick-disclosure","data-countdown","data-vehicle-key","data-deck-key","data-tune-kit","data-kit","data-pay","data-op"].map(k=>n.getAttribute(k)||"").join("|").replace(/^\|+$/,"")):"";
const compatible=(a,b)=>a&&a.nodeType===b.nodeType&&(a.nodeType!==1||a.tagName===b.tagName&&key(a)===key(b));
export function patchDOM(old,next){
 if(!old||!next)return;
 if(!compatible(old,next)){old.replaceWith(next.cloneNode(true));return;}
 if(old.nodeType!==1){if(old.nodeValue!==next.nodeValue)old.nodeValue=next.nodeValue;return;}
 if(old.matches("[data-variant-deck]")&&old.dataset.deckKey!==next.dataset.deckKey){old.replaceWith(next.cloneNode(true));return;}
 if(old.hasAttribute("data-countdown")&&old.getAttribute("data-countdown")===next.getAttribute("data-countdown"))return;
 if(old.hasAttribute("aria-busy")&&old.matches("button"))return;
 if(old.matches("[data-variant-deck]")&&old.dataset.mounted&&old.dataset.deckKey===next.dataset.deckKey)return;
 if(old.isEqualNode(next))return;
 if(old.matches("form")&&old.contains(old.ownerDocument.activeElement))return;
 for(const a of [...old.attributes])if(!next.hasAttribute(a.name)&&!["open","aria-expanded","style","inert"].includes(a.name))old.removeAttribute(a.name);
 for(const a of [...next.attributes])if(old.getAttribute(a.name)!==a.value&&!(a.name==="open"&&old.tagName==="DETAILS"))old.setAttribute(a.name,a.value);
 let cursor=old.firstChild;
 for(const n of [...next.childNodes]){let candidate=compatible(cursor,n)?cursor:null;if(!candidate&&key(n))for(let p=cursor;p;p=p.nextSibling)if(compatible(p,n)){candidate=p;break;}
 if(candidate){if(candidate!==cursor)old.insertBefore(candidate,cursor);patchDOM(candidate,n);cursor=candidate.nextSibling;}else old.insertBefore(n.cloneNode(true),cursor);}
 while(cursor){const after=cursor.nextSibling;cursor.remove();cursor=after;}
}
