import {parseFilterScope764,encodeFilterScope764} from "../event-target743.js";
import {scopeValues} from "../event-goals743.js";
import {esc} from "../ui.js";
const select=(name,vals,value)=>'<select name="'+name+'"><option value="">Qualquer</option>'+vals.map(([v,l])=>'<option value="'+esc(v)+'" '+(String(value??"")===String(v)?"selected":"")+'>'+esc(l)+'</option>').join("")+'</select>';
export function extraEventFilters(prefix="",scope="",primary=""){
 const f=parseFilterScope764(scope),labels={brand:"Marca adicional",collection:"Coleção",segment:"Segmento",category:"Categoria",color:"Cor"};
 const input=(key,label)=>'<label>'+label+'<input type="number" min="0" name="'+prefix+"filter_"+key+'" value="'+esc(f[key]??"")+'"></label>';
 return '<details class="panel" '+(scope.startsWith("multi:")?"open":"")+'><summary>Filtros combináveis (todos devem ser atendidos)</summary><div class="filter-fields">'+Object.entries(labels).map(([key,label])=>'<label>'+label+select(prefix+"filter_"+key,scopeValues(key),key===primary?"":f[key])+'</label>').join("")+input("minYear","Ano mínimo")+input("maxYear","Ano máximo")+input("minPrice","Valor base mínimo (R$)")+input("maxPrice","Valor base máximo (R$)")+'<label>Canal'+select(prefix+"filter_channel",[["physical","Venda/negociação presencial"],["supplier","Fornecedores"],["marketplace","Marketplace"],["auction","Leilão"],["salvage","Ferro-velho"]],f.channel)+'</label><label><input type="checkbox" name="'+prefix+'filter_profitable" value="true" '+(f.profitable?"checked":"")+'> Somente vendas com margem positiva registrada</label></div></details>';
}
export function combinedScope764(values){
 const f=parseFilterScope764(values.scope||"");
 if(values.scopeType&&values.scopeValue)f[values.scopeType]=values.scopeValue;
 for(const [key,value] of Object.entries(values))if(key.startsWith("filter_")&&value!==""){const name=key.slice(7);if(f[name]!=null&&String(f[name])!==String(value))throw Error("Dois valores conflitantes para "+name+".");f[name]=value;}
 return encodeFilterScope764(f);
}
