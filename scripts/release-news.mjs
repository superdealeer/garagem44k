// Executado somente no deploy estático. Não usa Firebase, segredos nem servidores.
import {readFileSync,writeFileSync} from "node:fs";
import {execFileSync} from "node:child_process";
import {RELEASE_NEWS} from "../src/release-news.js";
const revision=process.env.GITHUB_SHA;
if(!revision||!/^[a-f0-9]{40}$/i.test(revision))throw Error("GITHUB_SHA inválido");
// Uma manutenção silenciosa preserva exatamente a notícia do último
// lançamento anunciado; a revisão de cache continua seguindo o código novo.
const currentPackage=JSON.parse(readFileSync("package.json","utf8"));
const newsRevision=currentPackage.releaseNewsBase||revision;
if(!/^[a-f0-9]{40}$/i.test(newsRevision))throw Error("SHA da notícia inválido");
const {version}=newsRevision===revision?currentPackage:JSON.parse(execFileSync("git",["show",newsRevision+":package.json"],{encoding:"utf8"}));
const subjects=execFileSync("git",["log","-6","--format=%s",newsRevision],{encoding:"utf8"}).trim().split(/\r?\n/).filter(Boolean);
const summary=subjects.map(s=>"• "+s).join("\n");
const text=version==="6.0.1"?RELEASE_NEWS.body+"\n\nCommits recentes:\n"+summary:"Alterações publicadas no Garagem 44K:\n"+summary;
const release={id:"deployment-"+newsRevision,title:"Garagem 44K • Atualização "+version,body:text};
writeFileSync("public/src/release-news.js","export const RELEASE_NEWS = "+JSON.stringify(release,null,2)+";\n");
// A publicação muda também a chave do cache PWA: novos códigos não ficam
// presos no cache anterior mesmo se package.json não tiver sido incrementado.
const sw=readFileSync("public/sw.js","utf8").replace(/const VERSION="[^"]+"/,'const VERSION="'+revision.slice(0,12)+'"');
writeFileSync("public/sw.js",sw);
