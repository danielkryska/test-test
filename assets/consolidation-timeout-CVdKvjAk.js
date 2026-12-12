const s=6e4,a=async(t,r)=>{let e;try{return await Promise.race([t(),new Promise((o,i)=>{e=setTimeout(()=>i(new Error("timed out")),r)})])}finally{e!==void 0&&clearTimeout(e)}};export{s as D,a as w};
