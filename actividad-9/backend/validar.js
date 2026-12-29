function fallo(campo) {
  throw Object.assign(new Error('Revisa el campo '+campo),{status:400});
}
function texto(d,k,max) {
  const v=d?.[k];
  if(typeof v!=='string'|| !v.trim() || v.trim().length>max || v.includes('\0')) fallo(k);
  return v.trim();
}
function opcion(d,k,lista) {
  if(!lista.includes(d?.[k])) fallo(k);
  return d[k];
}
export function rescate(d) {
  return {
    titulo:texto(d,'titulo',90), descripcion:texto(d,'descripcion',1000),
    categoria:opcion(d,'categoria',['Perro','Gato','Silvestre']),
    urgencia:opcion(d,'urgencia',['Alta','Media','Baja']),
    estado:opcion(d,'estado',['Rescatado','En Tratamiento','En Adopción','Adoptado'])
  };
}
export function producto(d) {
  if(!Number.isInteger(d?.stock)||d.stock<0||d.stock>2147483647) fallo('stock');
  return {nombre:texto(d,'nombre',90), stock:d.stock};
}
