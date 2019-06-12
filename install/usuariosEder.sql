INSERT INTO eder.usuarios(usuario, rol, md5clave, activo, nombre, apellido)
    VALUES ('adeheza'      ,'subcoordinador','d24162a97e0ea930daeccf72f5b10566'   , TRUE ,'ALDANA ROCÍO'       ,'DEHEZA'         ),
           ('scuppari'     ,'subcoordinador','dcb23c99d06134150925913f883d0c3e'   , TRUE ,'SILVANA'            ,'CUPPARI'        ),
           ('lmendoza'     ,'coordinador'   ,'a5030a57d34e33c6e6ce45ce8810de18'   , TRUE ,'LAURA'              ,'MENDOZA'        ),
           ('mfsablich'    ,'coordinador'   ,'983424b1a1d6b3596aafe00bbf729807'   , TRUE ,'MARÍA FLORENCIA'    ,'SABLICH'        ),

           ('ralbornoz'    ,'encuestador'   ,null, TRUE,'RODRIGO EXEQUIEL'    ,'ALBORNOZ'      ),  
           ('sbarreto'     ,'encuestador'   ,null, TRUE,'SOFÍA LUZ'           ,'BARRETO'       ),    
           ('lcanseco'     ,'encuestador'   ,null, TRUE,'LAURA BEATRIZ'       ,'CANSECO CORREA'),
           ('kcuenca'      ,'encuestador'   ,null, TRUE,'KARINA ALEJANDRA'    ,'CUENCA'        ),
           ('mdamborearena','encuestador'   ,null, TRUE,'MARIA JOSE'          ,'DAMBOREARENA'  ),   
           ('edavico'      ,'encuestador'   ,null, TRUE,'EMANUEL'             ,'DAVICO'        ),      
           ('gfidani'      ,'encuestador'   ,null, TRUE,'GUSTAVO ARIEL'       ,'FIDANI CABANA' ),
           ('lgervai'      ,'encuestador'   ,null, TRUE,'LARA'                ,'GERVAI'        ),         
           ('fgil'         ,'encuestador'   ,null, TRUE,'FERNANDO ENRIQUE'    ,'GIL'           ),
           ('mlaino'       ,'encuestador'   ,null, TRUE,'MARÍANELA'           ,'LAINO'         ),    
           ('amartinez'    ,'encuestador'   ,null, TRUE,'ALEJANDRA'           ,'MARTINEZ'      ),    
           ('dorsini'      ,'encuestador'   ,null, TRUE,'DIEGO SEBASTIÁN'     ,'ORSINI'        ),
           ('mpalopoli'    ,'encuestador'   ,null, TRUE,'MÓNICA'              ,'PALÓPOLI'      ),       
           ('mpedemonte'   ,'encuestador'   ,null, TRUE,'MARÍA CANDELA'       ,'PEDEMONTE'     ),
           ('mperruelo'    ,'encuestador'   ,null, TRUE,'MAITEN'              ,'PERRUELO'      ),       
           ('ipocztaruk'   ,'encuestador'   ,null, TRUE,'IVÁN'                ,'POCZTARUK'     ),         
           ('mprevosti'    ,'encuestador'   ,null, TRUE,'MATÍAS'              ,'PREVOSTI'      ),       
           ('fprieto'      ,'encuestador'   ,null, TRUE,'FEDERICO'            ,'PRIETO'        ),     
           ('jscheild'     ,'encuestador'   ,null, TRUE,'JUAN GUILLERMO'      ,'SCHEILD'       ),
           ('mtamargo'     ,'encuestador'   ,null, TRUE,'MAILÉN'              ,'TAMARGO GANDÍA'),       
           ('lbenevento'   ,'recuperador'   ,null, TRUE,'LEONEL MATIAS'       ,'BENEVENTO'     ),
           ('plongo'       ,'recuperador'   ,null, TRUE,'PABLO ORLANDO'       ,'LONGO'         ),
           ('mhedrera'     ,'recuperador'   ,null, TRUE,'MARIA DE LOS ANGELES','HEDRERA'       ),
           ('imontagna'    ,'recuperador'   ,null, TRUE,'ISABEL HAYDÉE'       ,'MONTAGNA'      ),
           ('mpolutranka'  ,'recuperador'   ,null, TRUE,'MARIA ALEJANDRA'     ,'POLUTRANKA'    ),
           ('azimmermann'  ,'recuperador'   ,null, TRUE,'ANA MARIA'           ,'ZIMMERMANN'    ),    
           ('agantiva'     ,'recepcionista' ,null, TRUE,'ANA MARÍA'           ,'GANTIVA GARZÓN'),    
           ('trosenzuaig'  ,'recepcionista' ,null, TRUE,'TERESA BEATRIZ'      ,'ROSENZUAIG'    ),
           ('asalomon'     ,'recepcionista' ,null, TRUE,'AMARU TUPAC'         ,'SALOMON LILLO' ),  
           ('jsalomon'     ,'recepcionista' ,null, TRUE,'JAVIER MAURICIO'     ,'SALOMON '      ),
           ('mrodella'     ,'recepcionista' ,null, TRUE,'MARIA SOL'           ,'RODELLA'       ),    
           ('vlarralde'    ,'recepcionista' ,null, TRUE,'VIOLETA'             ,'LARRALDE'      ),      
           ('mzmud'        ,'recepcionista' ,null, TRUE,'MAURICIO DAVID'      ,'ZMUD'          );
		   
		   
update eder.usuarios set md5clave = (select md5('albo88roralbornoz'       )) where usuario = 'ralbornoz'    ;		   
update eder.usuarios set md5clave = (select md5('sofbar97sbarreto'        )) where usuario = 'sbarreto'     ;		   
update eder.usuarios set md5clave = (select md5('canlau67lcanseco'        )) where usuario = 'lcanseco'     ;
update eder.usuarios set md5clave = (select md5('kar56cuekcuenca'         )) where usuario = 'kcuenca'      ;
update eder.usuarios set md5clave = (select md5('mardam71mdamborearena'   )) where usuario = 'mdamborearena';
update eder.usuarios set md5clave = (select md5('ema98davedavico'         )) where usuario = 'edavico'      ;
update eder.usuarios set md5clave = (select md5('fidgus12gfidani'         )) where usuario = 'gfidani'      ;
update eder.usuarios set md5clave = (select md5('larger45lgervai'         )) where usuario = 'lgervai'      ;
update eder.usuarios set md5clave = (select md5('fergil34fgil'            )) where usuario = 'fgil'         ;
update eder.usuarios set md5clave = (select md5('marlai23mlaino'          )) where usuario = 'mlaino'       ;
update eder.usuarios set md5clave = (select md5('alemar28amartinez'       )) where usuario = 'amartinez'    ;
update eder.usuarios set md5clave = (select md5('orsidi92dorsini'         )) where usuario = 'dorsini'      ;
update eder.usuarios set md5clave = (select md5('palomon7mpalopoli'       )) where usuario = 'mpalopoli'    ;
update eder.usuarios set md5clave = (select md5('pedemar5mpedemonte'      )) where usuario = 'mpedemonte'   ;
update eder.usuarios set md5clave = (select md5('permai38mperruelo'       )) where usuario = 'mperruelo'    ;
update eder.usuarios set md5clave = (select md5('iva73pocipocztaruk'      )) where usuario = 'ipocztaruk'   ;
update eder.usuarios set md5clave = (select md5('prevoma5mprevosti'       )) where usuario = 'mprevosti'    ;
update eder.usuarios set md5clave = (select md5('prie6fedfprieto'         )) where usuario = 'fprieto'      ;
update eder.usuarios set md5clave = (select md5('juasch82jscheild'        )) where usuario = 'jscheild'     ;
update eder.usuarios set md5clave = (select md5('tama9maimtamargo'        )) where usuario = 'mtamargo'     ;
update eder.usuarios set md5clave = (select md5('beneleo6lbenevento'      )) where usuario = 'lbenevento'   ;
update eder.usuarios set md5clave = (select md5('palon427plongo'          )) where usuario = 'plongo'       ;
update eder.usuarios set md5clave = (select md5('hedmar54mhedrera'        )) where usuario = 'mhedrera'     ;
update eder.usuarios set md5clave = (select md5('montais3imontagna'       )) where usuario = 'imontagna'    ;
update eder.usuarios set md5clave = (select md5('ale78polmpolutranka'     )) where usuario = 'mpolutranka'  ;
update eder.usuarios set md5clave = (select md5('ana75zimazimmermann'     )) where usuario = 'azimmermann'  ;
update eder.usuarios set md5clave = (select md5('gan39anaagantiva'        )) where usuario = 'agantiva'     ;
update eder.usuarios set md5clave = (select md5('roster74trosenzuaig'     )) where usuario = 'trosenzuaig'  ;
update eder.usuarios set md5clave = (select md5('amasal67asalomon'        )) where usuario = 'asalomon'     ;
update eder.usuarios set md5clave = (select md5('saljav29jsalomon'        )) where usuario = 'jsalomon'     ;
update eder.usuarios set md5clave = (select md5('rodmar31mrodella'        )) where usuario = 'mrodella'     ;
update eder.usuarios set md5clave = (select md5('lar30viovlarralde'       )) where usuario = 'vlarralde'    ;
update eder.usuarios set md5clave = (select md5('mudmaurimzmud'           )) where usuario = 'mzmud'        ;