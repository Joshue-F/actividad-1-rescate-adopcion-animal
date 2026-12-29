import {Router} from 'express';

export function crud(modelo, validar) {
  const router = Router();
  router.param('id', (req,res,next,id) => {
    if (!/^[1-9][0-9]{0,9}$/.test(id) || Number(id)>2147483647)
      return res.status(400).json({error:'ID inválido'});
    next();
  });
  function enviar(res, registro) {
    if (!registro) return res.status(404).json({error:'Registro no encontrado'});
    res.json(registro);
  }
  router.get('/', async (req,res) => {
    res.json(await modelo.listar(req.usuario));
  });
  router.get('/:id', async (req,res) => {
    enviar(res, await modelo.buscar(req.usuario, req.params.id));
  });
  router.post('/', async (req,res) => {
    const datos = validar(req.body);
    const nuevo = await modelo.crear(req.usuario, datos);
    res.location(req.baseUrl+'/'+nuevo.id).status(201).json(nuevo);
  });
  router.put('/:id', async (req,res) => {
    const datos = validar(req.body);
    enviar(res, await modelo.editar(req.usuario, req.params.id, datos));
  });
  router.delete('/:id', async (req,res) => {
    enviar(res, await modelo.borrar(req.usuario, req.params.id));
  });
  return router;
}
