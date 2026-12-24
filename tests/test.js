const fs=require("fs"),path=require("path"),assert=require("assert");
const html=fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8");
const code=html.split("// LOGIC START")[1].split("// LOGIC END")[0];
const m={exports:{}}; new Function("module","exports",code)(m,m.exports); const L=m.exports;
let n=0; function eq(a,b,msg){assert.deepStrictEqual(a,b,msg);n++;} function ok(v,msg){assert.ok(v,msg);n++;}

eq(L.buildCommit("feat","auth","add login"),"feat(auth): add login");
ok(L.buildCommit("feat","","x","","","api changed").includes("BREAKING CHANGE: api changed"));
ok(L.buildCommit("feat","","x","","","api changed").startsWith("feat!:"));
eq(L.validateCommit("feat: add thing").valid,true);
eq(L.validateCommit("added thing.").valid,false);
eq(L.branchName("feature","Add Password Reset!","APP-42"),"feature/APP-42-add-password-reset");
eq(L.slugify("Café déjà vu"),"cafe-deja-vu");
ok(L.gitignoreFor(["node","env"]).includes("node_modules/"));
eq(L.gitignoreFor(["node","env"]).split("\n").filter(l=>l===".env").length,1);
ok(L.COMMANDS.length>=8);
console.log("git-steroid: "+n+" tests passed");
