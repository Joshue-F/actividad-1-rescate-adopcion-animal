// Render fija este origen durante la compilación. La demo sirve ambos en el mismo origen.
const base=(import.meta.env.VITE_API_URL||'').replace(/\/$/,'');
export async function api(path,method='GET',data,token){
  const headers={'Content-Type':'application/json'};
  if(token) headers.Authorization='Bearer '+token;
  const r=await fetch(base+path,{method,headers,body:JSON.stringify(data)});
  if(!r.headers.get('content-type')?.includes('application/json'))
    throw Error('Comprueba la configuración de la API.');
  const json=await r.json();
  if(!r.ok) throw Object.assign(Error(json.error),{status:r.status});
  return json;
}
