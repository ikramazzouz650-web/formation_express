const path=require ("path")
const {add,hello}=require("./module_1")

console.log(path.dirname("/foo/bar/baz/asdf/quux"))
console.log(path.join("images//uploads","images.png"))

console.log(hello("ikram"))
console.log(add(5,6,()=>{console.log("bonjour")}))
























