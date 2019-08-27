"use strict";

import { ProcedureDef } from "./types-eder";
import { TableDefinition, coreFunctionParameters, ProcedureContext, ForeignKey, CoreFunctionParameters, Client } from "backend-plus";
export * from "./types-eder";

var changing = require('best-globals').changing;
var bestGlobals = require('best-globals');
var datetime = bestGlobals.datetime;
var fs = require('fs-extra');
var path = require('path');
var sqlTools = require('sql-tools');
var likear = require('like-ar');

var discrepances = require('discrepances');

const OPERATIVO = 'eder2019';
const MAIN_TABLENAME = 'hogares';
const formPrincipal = 'F:CHo-S';


/*definición de estructura completa, cuando exista ing-enc hay que ponerlo ahí*/ 
function createStructure(context, tableName){
    var be = context.be;
    var mainTableDef:TableDefinition = be.tableStructures[tableName](context);
    var getPkFromTableDef = function getPkFromTableDef(tableDef:TableDefinition){
        return tableDef.primaryKey.map(function(pk){
            return {fieldName:pk};
        })
    };
    var getFkFromTableDef = function getFkFromTableDef(tableDef:TableDefinition, parentTableName: string){
        // return tableDef.foreignKeys? tableDef.foreignKeys.map(fk=>fk.fields): [];
        let parentFk = (<ForeignKey[]> tableDef.foreignKeys).find(fk=>fk.references == parentTableName);
        return parentFk? parentFk.fields: [];
    }
    var struct={
        tableName:mainTableDef.name,
        pkFields:getPkFromTableDef(mainTableDef),
    };
    struct.childTables=[];
    if(mainTableDef.detailTables && mainTableDef.detailTables.length){
        mainTableDef.detailTables.forEach(function(detailTable){
            struct.childTables.push(
                changing(
                    createStructure(context, detailTable.table),
                    {fkFields: getFkFromTableDef(be.tableStructures[detailTable.table](context), tableName)}
                )
            );
        })
    }
    return struct;
}
/* fin definicion estructura completa */

async function hdr_contenido(context, parameters:{operativo:string, fecha:date, persona:string}){
    let be=context.be;
    var resultEncuestas = await context.client.query(` 
        select enc, enc||'h'||coalesce(hogar,1) as id_caso , hogar, zona as "z", rango_edad as "cohorte", sexo as "sx", 
                cnombre as "calle", nrocatastral as "N°", piso, cuerpo, departamento as "dto", habitacion as "hab", dispositivo,
                cant_hogares, carga_rol, entrea as rea, razon||'.'||coalesce(razon_1::text,razon_2::text,razon_3::text,razon_4::text,razon_5::text,razon_6::text,razon_7::text,razon_8::text,razon_9::text,'') as norea,
                (select min(ti1) from personas p where p.operativo = h.operativo and p.enc = h.enc and p.hogar = h.hogar) as rea_p,
                (select count(*) from visitas_hogar vh where vh.operativo = h.operativo and vh.enc = h.enc and vh.hogar = h.hogar) as visitas,
                concat_ws('; ', tem.obs, 'tel: '||nullif(telefono_fijo,'//'), 'cel: '||nullif(telefono_movil,'//'), 'R:'||(select min (ti2) from personas p where p.operativo = h.operativo and p.enc=h.enc and p.hogar = h.hogar ) ) as obs_total
            from tem left join cohortes using (cohorte)
                    left join hogares h using(operativo, enc)
            where operativo=$1 and carga_persona=$2 and carga_fecha=$3
            order by enc, hogar`,
        [parameters.operativo, parameters.persona, parameters.fecha]
    ).fetchAll();
    var resultPersonal = await context.client.query(`
        select persona, apellido, nombre
            from personal
            where persona = $1`,
        [parameters.persona]
    ).fetchUniqueRow();
    var result_titCol=await context.client.query(`
        select array_agg(rango_edad||' ' order by rango_edad) as "cohorte"
            from cohortes `, []
    ).fetchUniqueValue();
    var resultCuotas=await context.client.query(`
        select 'zona '||zona as "z", sexo as "sx", array_agg(autorizado order by zona, sexo desc,rango_edad ) as "sxrg_autorizado"
            from cuotas join cohortes using (cohorte)
            where zona='C'
            group by zona, sexo
            order by zona, sexo desc`, []
    ).fetchAll();
    return {
        encuestas:resultEncuestas.rows, 
        cuotas:{titCol:result_titCol.value,celdas:resultCuotas.rows}, 
        personal:resultPersonal.row,
        fechaCarga:parameters.fecha
    };
}


export const ProceduresEder : ProcedureDef[] = [
    // {
    //     action:'generar_formularios',
    //     parameters:[
    //         {name:'recorrido', typeName:'integer', references:'recorridos'}
    //     ],
    //     coreFunction:async function(context, parameters){
    //         var be=context.be;
    //         let resultUA = await context.client.query(
    //             `select *
    //                from unidad_analisis
    //                where principal = true and operativo = $1
    //             `,
    //             [OPERATIVO]
    //         ).fetchOneRowIfExists();
    //         if (resultUA.rowCount === 0){
    //             throw new Error('No se configuró una unidad de analisis como principal');
    //         }
    //         let row = resultUA.row;
    //         console.log('xxxxxxxxxxxxxxxxxxxxxxxxx resultUA',resultUA)
    //         console.log('xxxxxxxxxxxxxxxxxxxxxxxxx row',row)
    //         let resultPreguntas = await be.procedure.preguntas_ua_traer.coreFunction(context, row)
    //         var contenedorVacio = {};
    //         resultPreguntas.forEach(function(defPregunta){
    //             contenedorVacio[defPregunta.var_name] = defPregunta.unidad_analisis?[]:null;
    //         });
    //         contenedorVacio['u1'] = parameters.recorrido;
            
    //         var result = await context.client.query(
    //             `select debe_haber.id_caso
    //             from (select recorrido, armar_id(recorrido, s) as id_caso
    //                 from (select recorrido, cant_cues from supervision where recorrido=$1) r, lateral generate_series(1,cant_cues) s
    //             ) debe_haber left join grupo_personas hay on hay.id_caso::integer = debe_haber.id_caso and hay.operativo=$2
    //             where hay.id_caso is null`,
    //             [parameters.recorrido, OPERATIVO]
    //         ).execute();
    //         var params = {operativo: OPERATIVO};
    //         for(var i=0; i < result.rowCount; i++){
    //             await be.procedure.caso_guardar.coreFunction(context, changing(params,{id_caso:result.rows[i].id_caso, datos_caso:contenedorVacio}))
    //         }
    //         return {agregadas:result.rowCount}
    //     }
    // },
    {
        action:'caso_guardar',
        parameters:[
            {name:'operativo'   , typeName:'text', references:'operativos'},
            {name:'id_caso'     , typeName:'text'      },
            {name:'datos_caso'  , typeName:'jsonb'     },
        ],
        // bitacora:{always:true},
        definedIn: 'eder',
        coreFunction:async function(context:ProcedureContext, parameters: coreFunctionParameters){
            var client=context.client;
            parameters.datos_caso['operativo'] = parameters.operativo;
            parameters.datos_caso['id_caso'] = parameters.id_caso;
            //TODO: HACK: se saca la encuesta del id caso.
            var [enc,hogar] = parameters.id_caso.split('h');
            parameters.datos_caso['enc'] = enc;
            if (parameters.datos_caso.descargado) {
                delete parameters.datos_caso.descargado;
            }
            parameters.datos_caso.hogar=hogar;
            function borrarSuperflua(base, variable){
                if(base && base[variable] == null && variable in base){
                    delete base[variable];
                }
            }
            (parameters.datos_caso.personas||[]).forEach(function(persona){
                (persona.conyuges||[]).forEach(function(conyuge){
                    borrarSuperflua(conyuge, 'eder4_4');
                    borrarSuperflua(conyuge, 'eder4_5');
                    borrarSuperflua(conyuge, 'eder4_6'); })
            })
            var mainStruct = createStructure(context, MAIN_TABLENAME);
            var queries = sqlTools.structuredData.sqlWrite(parameters.datos_caso, mainStruct);
            console.log("#############",queries)
            for(var query of queries){
                try{
                    await client.query(query).execute();
                }catch(err){
                    console.log(err);
                    console.log(query);
                    throw err;
                }
            }
            return "ok";
        }
    },
    {
        action: 'caso_traer',
        parameters: [
            {name:'operativo'     ,references:'operativos',  typeName:'text'},
            {name:'id_caso'       ,typeName:'text'},
        ],
        resultOk: 'goToEnc',
        definedIn: 'eder',
        // bitacora:{always:true},
        coreFunction: async function(context: ProcedureContext, parameters: coreFunctionParameters){
            var client=context.client;
            var mainStruct = createStructure(context, MAIN_TABLENAME);
            var [enc, hogar] = parameters.id_caso.split('h');
            hogar = Number(hogar);
            var query = sqlTools.structuredData.sqlRead({operativo: parameters.operativo, enc, hogar}, mainStruct);
            try{
                var result = await client.query(query).fetchUniqueValue();
            }catch(err){
                console.log(err);
                console.log(query);
                throw err;
            }
            return {...parameters, 'datos_caso': result.value, 'formulario': formPrincipal};
        }
    },
    {
        action: 'caso_traer_o_crear',
        parameters: [
            {name:'operativo'     ,references:'operativos',  typeName:'text'},
            {name:'id_caso'       ,typeName:'text'},
        ],
        resultOk: 'goToEnc',
        // bitacora:{always:true},
        coreFunction: async function(context, parameters){
            var be = context.be;
            try{
                var result = await be.procedure['caso_traer'].coreFunction(context, parameters);
                return result
            }catch(err){
                var json = await be.procedure['caso_preparar'].coreFunction(context, parameters);
                await be.procedure['caso_guardar'].coreFunction(context, changing(parameters, {datos_caso:json}));
                return await be.procedure['caso_traer'].coreFunction(context, parameters);
            }
        }
    },
    {
        action:'pasar_json2ua',
        parameters:[
        ],
        progress:true,
        coreFunction:async function(context, parameters){
            /* GENERALIZAR: */
            var be=context.be;
            let mainTable=be.db.quoteIdent('hogares');
            /* FIN-GENERALIZAR: */
            let resultMain = await context.client.query(`SELECT * FROM ${mainTable} LIMIT 1`).fetchAll();
            if(resultMain.rowCount>0){
                console.log('HAY DATOS',resultMain.rows)
                throw new Error('HAY DATOS. NO SE PUEDE INICIAR EL PASAJE');
            }
            let resultJson = await context.client.query(
                `SELECT operativo, id_caso, datos_caso FROM formularios_json 
                  WHERE operativo=$1 and id_caso not in ('901008h1')`,
                [OPERATIVO]
            ).fetchAll();
            var procedureGuardar = be.procedure.caso_guardar;
            if(procedureGuardar.definedIn!='eder'){
                throw new Error('hay que sobreescribir caso_guardar');
            }
            // console.log('xxxxxxxxxxxxxx',resultJson.rows)
            for(var row of resultJson.rows){
                context.informProgress({message:row.id_caso});
                await procedureGuardar.coreFunction(context, row);
                /*
                (row.datos_caso.personas||[]).forEach(function(persona){
                    if(!('f8_padre_fin' in persona)){
                        // persona.f8_padre_fin=null;
                    }
                    if(!('f10_padre_fin' in persona)){
                        // persona.f10_padre_fin=null;
                    }
                })
                */
                var {datos_caso, id_caso, operativo} = await be.procedure.caso_traer.coreFunction(context, {operativo:row.operativo, id_caso:row.id_caso})
                var verQueGrabo = {datos_caso, id_caso, operativo}
                function mejorarHora(base, varname){
                    if(base[varname]){
                        base[varname] = base[varname].substr(base[varname].length-7);
                    }
                }
                function mejorarVisitas(listaVisitas){
                    (listaVisitas||[]).forEach(function(visita){
                        if(visita.visita_hora){
                            visita.visita_hora = visita.visita_hora.substr(visita.visita_hora.length-7);
                            try{
                                // visita.visita_hora = new Date("2019-01-01 "+visita.visita_hora).toISOString();
                            }catch(err){
                                // visita.visita_hora = new Date("2019-01-01 "+visita.visita_hora).toISOString();
                            }
                        }
                        mejorarHora(visita, 'ti7_hora');
                    })
                }
                mejorarVisitas(row.datos_caso.visitas_hogar);
                mejorarVisitas(verQueGrabo.datos_caso.visitas_hogar);
                (row.datos_caso.personas||[]).forEach(function(persona){
                    mejorarHora(persona, 'ti4');
                    mejorarHora(persona, 'ti5');
                    mejorarVisitas(persona.visitas_persona);
                });
                (verQueGrabo.datos_caso.personas||[]).forEach(function(persona){
                    mejorarHora(persona, 'ti4');
                    mejorarHora(persona, 'ti5');
                    mejorarHora(persona, 'ti7_hora');
                    mejorarVisitas(persona.visitas_persona);
                });
                try{
                    discrepances.showAndThrow(verQueGrabo,row, {unordered:true,autoTypeCast:true,notMemberAsUndefined:true})
                }catch(err){
                    console.log(verQueGrabo,row)
                    // throw err;
                    context.informProgress({message:JSON.stringify(err.message)});
                }
            }
            console.log('xxxxxxxx Terminó de pasar todo')
            return 'ok';
        }
    },
    {
        action:'pasar_ua2json',
        parameters:[
        ],
        progress:true,
        coreFunction:async function(context, parameters){
            /* GENERALIZAR: */
            var be=context.be;
            let mainTable=be.db.quoteIdent('hogares');
            /* FIN-GENERALIZAR: */
            /* NO VA
            let resultMain = await context.client.query(`SELECT * FROM ${mainTable} LIMIT 1`).fetchAll();
            if(resultMain.rowCount>0){
                console.log('HAY DATOS',resultMain.rows)
                throw new Error('HAY DATOS. NO SE PUEDE INICIAR EL PASAJE');
            }
            */
            let resultJson = await context.client.query(
                `SELECT operativo, id_caso FROM hogares h
                  WHERE operativo=$1 and id_caso not like ('9%')`,
                [OPERATIVO]
            ).fetchAll();
            var procedureTraer = be.procedure.caso_traer;
            /* NO VA
            if(procedureGuardar.definedIn!='eder'){
                throw new Error('hay que sobreescribir caso_guardar');
            }
            */
            // console.log('xxxxxxxxxxxxxx',resultJson.rows)
            for(var row of resultJson.rows){
                context.informProgress({message:row.id_caso});
                //await procedureTraer.coreFunction(context, row);
                //var {datos_caso, id_caso, operativo} = await be.procedure.caso_traer.coreFunction(context, {operativo:row.operativo, id_caso:row.id_caso})
                var datos_ua = await be.procedure.caso_traer.coreFunction(context, {operativo:row.operativo, id_caso:row.id_caso})
                await context.client.query(
                    `insert into formularios_backup (operativo,id_caso,fecha_hora,datos_caso) 
                      values($1,$2,current_timestamp,$3) 
                    `, [row.operativo, row.id_caso, datos_ua.datos_caso]
                ).execute()
            }
            return 'ok';
        }
    },
    {
        action:'desAsignarEstado',
        parameters:[
            {name:'operativo'   ,references:'operativos',  typeName:'text'},
            {name:'enc'                                 ,  typeName:'text'},
        ],
        progress:true,
        coreFunction:async function(context:ProcedureContext, params: coreFunctionParameters){
            await cambiarATipoEstadoDentroDelMismoRol(context.client, params.operativo, params.enc, 'asignado', 'disponible');
            return 'estado_cambiado';
        }
    },
    {
        action:'asignarCaso',
        parameters:[
            {name:'operativo'   ,references:'operativos',  typeName:'text'},
            {name:'enc'                                 ,  typeName:'text'},
            {name:'nuevo_rol'                           ,  typeName:'text'}
        ],
        progress:true,
        coreFunction:async function(context:ProcedureContext, params: coreFunctionParameters){
            //acá no cambia de tipo de estado en el mismo rol porque puede cambiar de enc_descargado -> rec_asignado
            await setEstadoViaTipoYRol(context.client, params.operativo, params.enc, 'asignado', params.nuevo_rol);
            return 'estado_cambiado';
        }
    },
    {
        action: 'controlar_fecha_hora',
        parameters:[
            {name:'client_datetime'        , typeName:'timestamp' }
        ],
        coreFunction:async function(context, params){
            var clientDatetime = params.client_datetime;
            var serverDatetime = datetime.now();
            var diff = serverDatetime>clientDatetime?serverDatetime.sub(clientDatetime):clientDatetime.sub(serverDatetime);
            diff = diff.toHms();
            var result = {
                hora_ok  : diff < "00:15:00",
                fecha_ok : diff < "24:00:00"
            };
            return result;
        }
    },
    {
        action:'dispositivo_cargar',
        parameters:[
            {name:'operativo', typeName:'text'   , defaultValue:'eder2019'},
            {name:'fecha'    , typeName:'date'   , specialDefaultValue:'current_date'},
            {name:'persona'  , typeName:'integer', references:'personas'},
        ],
        resultOk:'ls_hdr_cargar',
        // bitacora:{always:true},
        coreFunction:async function(context, parameters){
            var be = context.be;
            var content = await hdr_contenido(context, parameters);
            var casos:any[]=[];
            async function cargarCasos(encuestas){
                for(let encuesta of encuestas){
                    var params={
                        operativo:OPERATIVO,
                        id_caso:encuesta.id_caso
                    }
                    var caso = await be.procedure['caso_traer_o_crear'].coreFunction(context, params);
                    casos.push(caso);
                };
            }
            await cargarCasos(content.encuestas);
            //TODO: usar funciones de seteo de estados 
            //marcar encuestas como ya cargadas
            
            await context.client.query(`
                UPDATE tem 
                SET dispositivo = 'cargada'
                  WHERE operativo=$1 and carga_persona=$2 and carga_fecha=$3`,
                [parameters.operativo, parameters.persona, parameters.fecha]
            ).execute();

            //TODO: como el supervisor no tiene tipo de estado descargado quedaba en nulo, mejorar
            await context.client.query(`
                UPDATE tem 
                SET estado=(select estado from estados where rol = carga_rol and tipo_estado = 'cargado')
                  WHERE operativo=$1 and carga_persona=$2 and carga_fecha=$3 and carga_rol <> 'supervisor'`,
                [parameters.operativo, parameters.persona, parameters.fecha]
            ).execute();
            
            return {casos, ...content};
        }
    },
    {
        action:'hdr_contenido',
        parameters:[
            {name:'operativo', typeName:'text'   , defaultValue:'eder2019'},
            {name:'fecha'    , typeName:'date'   , specialDefaultValue:'current_date'},
            {name:'persona'  , typeName:'integer', references:'personas'},
        ],
        coreFunction:async function(context, parameters){
            return await hdr_contenido(context, parameters);
        }
    },
    {
        action:'asignacion_recepcion',
        parameters:[
            {name:'operativo'         ,references:'operativos',  typeName:'text'   , defaultValue:'eder2019' },
            {name:'semana'            ,references:'tem'       ,  typeName:'integer' },
            {name:'lote'              ,references:'tem'       ,  typeName:'integer' },
        ],
        progress:true,
        // bitacora:{always:true},
        coreFunction:async function(context, parameters){
            let res = await context.client.query(`
                select *
                  from tem
                  where operativo=$1 and semana=$2 and lote=$3`,
                [parameters.operativo, parameters.semana, parameters.lote]
            ).fetchAll();
            return res.rows;
        }
    },
    {
        action:'verificar_caso',
        parameters:[
            {name:'operativo'         ,references:'operativos',  typeName:'text'   , defaultValue:'eder2019' },
            {name:'enc'               ,references:'tem'       ,  typeName:'text' },
            {name:'rol'               ,references:'tem'       ,  typeName:'text' }
        ],
        progress:true,
        coreFunction:async function(context:ProcedureContext, params: coreFunctionParameters){
            return await cambiarATipoEstadoDentroDelMismoRol(context.client, params.operativo, params.enc, tipoEstadoAnteriorAVerificado(params.rol), 'verificado');
        }
    },
    {
    action:'deshacer_verificar_caso',
        parameters:[
            {name:'operativo'         ,references:'operativos',  typeName:'text'   , defaultValue:'eder2019' },
            {name:'enc'               ,references:'tem'       ,  typeName:'text' },
            {name:'rol'               ,references:'tem'       ,  typeName:'text' }
        ],
        progress:true,
        coreFunction:async function(context:ProcedureContext, params: coreFunctionParameters){
            return await cambiarATipoEstadoDentroDelMismoRol(context.client, params.operativo, params.enc, 'verificado', tipoEstadoAnteriorAVerificado(params.rol));
        }
    },
    {
    action:'finalizar_campo',
        parameters:[
            {name:'operativo'         ,references:'operativos',  typeName:'text'   , defaultValue:'eder2019' },
            {name:'enc'               ,references:'tem'       ,  typeName:'text' },
            {name:'rol'               ,references:'tem'       ,  typeName:'text' }
        ],
        progress:true,
        coreFunction:async function(context:ProcedureContext, params: coreFunctionParameters){
            await setEstado(context.client, params.operativo, params.enc, 'fin_de_campo');
            return 'guardado';
        }
    },
    {
    action:'deshacer_finalizar_campo',
        parameters:[
            {name:'operativo'         ,references:'operativos',  typeName:'text'   , defaultValue:'eder2019' },
            {name:'enc'               ,references:'tem'       ,  typeName:'text' },
            {name:'rol'               ,references:'tem'       ,  typeName:'text' }
        ],
        progress:true,
        coreFunction:async function(context:ProcedureContext, params: coreFunctionParameters){
            //return await cambiarATipoEstadoDentroDelMismoRol(context.client, params.operativo, params.enc, 'fin_de_campo', 'verificar');
            const result = await context.client.query('SELECT * FROM tem WHERE operativo = $1 AND enc = $2', [params.operativo, params.enc]).fetchUniqueRow();
            let encu = result.row;
            let ultimoRolSegunCodigo = encu.cod_sup? 'supervisor' : (encu.cod_recu? 'recuperador' : 'encuestador');
            return await setEstadoViaTipoYRol(context.client, params.operativo,params.enc, 'verificado', ultimoRolSegunCodigo);
        }
    },
    {action:'pasar_a_procesamiento',
        parameters:[
            {name:'operativo'         ,references:'operativos',  typeName:'text'   , defaultValue:'eder2019' },
            {name:'enc'               ,references:'tem'       ,  typeName:'text' },
            {name:'rol'               ,references:'tem'       ,  typeName:'text' }
        ],
        progress:true,
        coreFunction:async function(context:ProcedureContext, params: coreFunctionParameters){
            await setEstado(context.client, params.operativo, params.enc, 'procesamiento');
            return 'guardado';
        }
    },
    {
    action:'deshacer_pasar_a_procesamiento',
        parameters:[
            {name:'operativo'         ,references:'operativos',  typeName:'text'   , defaultValue:'eder2019' },
            {name:'enc'               ,references:'tem'       ,  typeName:'text' },
            {name:'rol'               ,references:'tem'       ,  typeName:'text' }
        ],
        progress:true,
        coreFunction:async function(context:ProcedureContext, params: coreFunctionParameters){
            return await setEstado(context.client, params.operativo, params.enc, 'fin_de_campo');
        }
    },
    {action:'eliminar_conyuge',
        parameters:[
            {name:'operativo'         ,references:'operativos', typeName:'text'   , defaultValue: 'eder2019' },
            {name:'enc'               ,references:'tem'       , typeName:'text'    },
            {name:'hogar'                                     , typeName:'integer' },
            {name:'p0'                                        , typeName:'integer' },
            {name:'conyuge'                                   , typeName:'integer' },
            {name:'nombre_conyuge', label:'nombre del conyuge', typeName:'text'   , defaultValue: null},
            {name:'edad_p0'       , label:'edad de p0'        , typeName:'integer' },            
        ],
        //roles:['subcoordinador','coordinador','admin'],
        progress:true,
        coreFunction: async function(context:ProcedureContext, params: coreFunctionParameters){
            let rCony = await context.client.query(
                `SELECT c.*,p.p3b edad_p0 FROM conyuges c join personas p using(operativo, enc,hogar,p0)
                  WHERE operativo=$1 and enc=$2 and hogar=$3 and p0=$4 and conyuge=$5 `,
                [params.operativo, params.enc, params.hogar, params.p0, params.conyuge ]
            ).fetchUniqueRow();
            let rrCony=rCony.row;
            if(params.edad_p0!==rrCony.edad_p0){
                throw new Error('Error, la edad de p0 no concide! ')
            }
            if(params.nombre_conyuge==null &&rrCony.eder8_2a!=null
                ||params.nombre_conyuge!=null && rrCony.eder8_2a==null
                ||!(params.nombre_conyuge==null && rrCony.eder8_2a==null)
                ||params.nombre_conyuge.toLowerCase().trim()!==rrCony.eder8_2a.toLowerCase().trim()){
                throw new Error('Error, el nombre del conyuge  no concide! ')
            }
            try{ 
                await eliminar_data(context, 'conyuges',params)
                return "conyuge eliminado!";
            }catch(err){
                context.informProgress({message:JSON.stringify(err.message)});
                return "Error!"
            }
        }            
    },
    {action:'eliminar_hijo',
        parameters:[
            {name:'operativo'         ,references:'operativos', typeName:'text'   , defaultValue: OPERATIVO },
            {name:'enc'               ,references:'tem'       , typeName:'text'    },
            {name:'hogar'                                     , typeName:'integer' },
            {name:'p0'                                        , typeName:'integer' },
            {name:'hijo'                                      , typeName:'integer' },
            {name:'nombre'                                    , typeName:'text'    },
            {name:'nombre_hijo'   , label:'nombre del hijo'   , typeName:'text'   , defaultValue: null},
            {name:'edad_p0'       , label:'edad de p0'        , typeName:'integer' },
        ],
        //roles:['subcoordinador','coordinador','admin'],
        progress:true,
        coreFunction:async function(context, params){
            let rHijo = await context.client.query(
                `SELECT c.*,p.p3b edad_p0 FROM hijos c join personas p using(operativo, enc,hogar,p0)
                  WHERE operativo=$1 and enc=$2 and hogar=$3 and p0=$4 and hijo=$5 `,
                [params.operativo, params.enc, params.hogar, params.p0, params.hijo ]
            ).fetchUniqueRow();
            let rrHijo=rHijo.row;
            if(params.edad_p0!==rrHijo.edad_p0){
                throw new Error('Error, la edad de p0 no concide! ')
            }
            if(params.nombre_conyuge==null &&rrHijo.eder10_2a!=null
                ||params.nombre_conyuge!=null && rrHijo.eder10_2a==null
                ||!(params.nombre_conyuge==null && rrHijo.eder10_2a==null)
                ||params.nombre_hijo.toLowerCase().trim()!==rrHijo.eder10_2a.toLowerCase().trim() ){
                throw new Error('Error, el nombre del hijo  no concide! ')
            }
            try{ 
                await eliminar_data(context, 'hijos',params)
                return "hijo eliminado!";
            }catch(err){
                context.informProgress({message:JSON.stringify(err.message)});
                return "Error!"
            }
        }
    },
    {action:'trasladar_formulario_tia',
        parameters:[
            {name:'operativo'         ,references:'operativos', typeName:'text'   , defaultValue: OPERATIVO },
            {name:'enc'               ,references:'tem'       , typeName:'text'    },
            {name:'hogar'                                     , typeName:'integer' },
            {name:'p0'                                        , typeName:'integer' },
            {name:'p0desde'                                   , typeName:'integer' },
            {name:'vacio?'                                    , typeName:'boolean' , defaultValue:false},
            {name:'nombreP0'                                  , typeName:'text' },
            {name:'edadP0'                                    , typeName:'integer' },
            {name:'nombreP0desde'                             , typeName:'text' },
            {name:'edadP0desde'                               , typeName:'integer' },
            {name:'confirma',label:'Confirma perdida de datos TIA de P0? ', typeName:'boolean', defaultValue:false },
        ],
        //roles:['subcoordinador','coordinador','admin'],
        progress:true,
        coreFunction:async function(context, params){
            return "Haciendo....."
        /* controlar que el p0desde tenga datos TIA
        xenc  =
xhogar=
xp0   =
ep0   =
--pasar los datos del registro e de personas al registro p
update personas p set 
    ti7             = e.ti7          ,
--  ti1             = e.ti1          ,
    ti2             = e.ti2          ,
    ti3             = e.ti3          ,
--  ti4             = e.ti4          ,
    ti6             = e.ti6          ,
    espti6_4        = e.espti6_4     ,
    eder1_1mes      = e.eder1_1mes   ,
    eder1_1annio    = e.eder1_1annio ,
    retro           = e.retro        ,
    eder13_0        = e.eder13_0     ,
    eder13_1        = e.eder13_1     ,
    esp13_1_2       = e.esp13_1_2    ,
    esp13_1_3       = e.esp13_1_3    ,
    esp13_1_4       = e.esp13_1_4    ,
    eder13_2        = e.eder13_2     ,
    eder13_3        = e.eder13_3     ,
    eder13_4        = e.eder13_4     ,
    eder13_5        = e.eder13_5     ,
    eder13_6        = e.eder13_6     ,
    eder13_7        = e.eder13_7     ,
    eder13_7h       = e.eder13_7h    ,
    eder13_8        = e.eder13_8     ,
    eder13_9        = e.eder13_9     ,
    eder13_10       = e.eder13_10    ,
    eder14_0        = e.eder14_0     ,
    eder14_1        = e.eder14_1     ,
    esp14_1_2       = e.esp14_1_2    ,
    esp_14_1_3      = e.esp_14_1_3   ,
    esp_14_1_4      = e.esp_14_1_4   ,
    eder14_2        = e.eder14_2     ,
    eder14_3        = e.eder14_3     ,
    eder14_4        = e.eder14_4     ,
    eder14_5        = e.eder14_5     ,
    eder14_6        = e.eder14_6     ,
    eder14_7        = e.eder14_7     ,
    eder14_7h       = e.eder14_7h    ,
    eder14_8        = e.eder14_8     ,
    eder14_9        = e.eder14_9     ,
    eder14_10       = e.eder14_10    ,
    eder15_1        = e.eder15_1     ,
    eder15_2        = e.eder15_2     ,
    eder16          = e.eder16       ,
    observaciones   = e.observaciones,
    ti5             = e.ti5          ,
    f2_fin          = e.f2_fin       ,
    f3_fin          = e.f3_fin       ,
    f4_fin          = e.f4_fin       ,
    f5_fin          = e.f5_fin       ,
    f5_10_fin       = e.f5_10_fin    ,
    f6_2a_fin       = e.f6_2a_fin    ,
    f6_2b_fin       = e.f6_2b_fin    ,
    f6_2c_fin       = e.f6_2c_fin    ,
    f6_2d_fin       = e.f6_2d_fin    ,
    f6_2e_fin       = e.f6_2e_fin    ,
    f6_3_fin        = e.f6_3_fin     ,
    f7_3_fin        = e.f7_3_fin     ,
    f7_4_fin        = e.f7_4_fin     ,
    f7_5_fin        = e.f7_5_fin     ,
    f7_6_fin        = e.f7_6_fin     ,
    f7_7_fin        = e.f7_7_fin     ,
    f8_padre_fin    = e.f8_padre_fin ,
    f9_1_fin        = e.f9_1_fin     ,
    f9_2_fin        = e.f9_2_fin     ,
    f9_3_fin        = e.f9_3_fin     ,
    f10_padre_fin   = e.f10_padre_fin, 
    f11_fin         = e.f11_fin      ,
    f12_1_fin       = e.f12_1_fin    ,
    f12_1b_fin      = e.f12_1b_fin   ,
    f12_1c_fin      = e.f12_1c_fin   ,
    f12_1d_fin      = e.f12_1d_fin   ,
    f12_1e_fin      = e.f12_1e_fin   ,
    f12_1f_fin      = e.f12_1f_fin   ,
    f12_3_fin       = e.f12_3_fin    ,
    eder2_1         = e.eder2_1      ,
    eder2_1_2_esp   = e.eder2_1_2_esp, 
    eder2_1_3_esp   = e.eder2_1_3_esp, 
    eder2_1_4_esp   = e.eder2_1_4_esp, 
    eder2_2         = e.eder2_2      ,
    eder3_1         = e.eder3_1      ,
    eder4_1         = e.eder4_1      ,
    eder4_4         = e.eder4_4      ,
    eder4_5         = e.eder4_5      ,
    eder4_6         = e.eder4_6      ,
    eder5_1         = e.eder5_1      ,
    eder6_1         = e.eder6_1      ,
    eder6_2a_dis    = e.eder6_2a_dis ,
    eder6_2b_dis    = e.eder6_2b_dis ,
    eder6_2c_dis    = e.eder6_2c_dis ,
    eder6_2d_dis    = e.eder6_2d_dis ,
    eder6_2e_dis    = e.eder6_2e_dis ,
    eder7_1         = e.eder7_1      ,
    eder7_1a        = e.eder7_1a     ,
    eder7_2         = e.eder7_2      ,
    eder7_2b        = e.eder7_2b     ,
    eder7_3_dis     = e.eder7_3_dis  ,
    eder7_4_dis     = e.eder7_4_dis  ,
    eder7_5_dis     = e.eder7_5_dis  ,
    eder7_6_dis     = e.eder7_6_dis  ,
    eder7_7_dis     = e.eder7_7_dis  ,
    eder8_1         = e.eder8_1      ,
    f_cony          = e.f_cony       ,
    eder9_1_dis     = e.eder9_1_dis  ,
    eder9_2_dis     = e.eder9_2_dis  ,
    eder9_3_dis     = e.eder9_3_dis  ,
    eder10_1        = e.eder10_1     ,
    eder10_1a       = e.eder10_1a    ,
    f_hijos         = e.f_hijos      ,
    eder10_9        = e.eder10_9     ,
    eder11_1        = e.eder11_1     ,
    eder11_2        = e.eder11_2     ,
    eder11_2a       = e.eder11_2a    ,
    eder12_1a_dis   = e.eder12_1a_dis,
    eder12_1b_dis   = e.eder12_1b_dis,
    eder12_1c_dis   = e.eder12_1c_dis,
    eder12_1d_dis   = e.eder12_1d_dis,
    eder12_1e_dis   = e.eder12_1e_dis,
    eder12_1f_dis   = e.eder12_1f_dis,
    eder12_3_dis    = e.eder12_3_dis 
    from personas e 
    where           
        p.enc    =    e.enc    and
        p.hogar  =    e.hogar  and
        p.enc    = 'xenc' and p.hogar=xhogar and 
        p.p0     =xp0    and e.p0= ep0   ;

    update conyuges set p0=ep0
     where enc='xenc' and hogar=xhogar and p0=xp0; 
    update hijos set p0=ep0
     where enc='xenc' and hogar=xhogar and p0=xp0;
    update annios_personas set p0=ep0
     where enc='xenc' and hogar=xhogar and p0=xp0;
    
    select * from visitas_personas   // QUE HAGO CON LAS VISITAS??
    where enc='xenc' and hogar=xhogar;
    -- ver si no hay que agregar las visitas y/o renumerarlas

        */  
         /*  
            let rper = await context.client.query(
                `SELECT * FROM personas 
                  WHERE operativo=$1 and enc=$2 and hogar=$3 and p0=$4 `,
                [OPERATIVO, params.enc, params.hogar, params.p0 ]
            ).fetchUniqueRow();
            if(params.vacio && (rper.row.p3a ||rper.row.p3b|| rper.row.ti1||rper.row.ti2)){
                throw new Error('El registro de personas no está vacio')
            }
            if( !params.vacio && (params.nombre==null &&rper.row.p1!=null
                ||params.nombre!=null && rper.row.p1==null
                ||!(params.nombre==null && rper.row.p1==null)
                ||params.nombre.toLowerCase().trim()!== rper.row.p1.toLowerCase().trim())){
                throw new Error('Dijo que el registro no esta vacio y el nombre no coincide')
            }
            if(!params.vacio && params.edad!== rper.row.p3b){
                throw new Error('Dijo que el registro no esta vacio y la edad no coincide')
            }
            if (!params.confirma){
                throw new Error('No confirmó Eliminacion Total de los datos de la persona!')
            }    
            try{ 
                await eliminar_data(context, 'personas',params)
                return "persona eliminada!";
            }catch(err){
                context.informProgress({message:JSON.stringify(err.message)});
                return "Error "
            }
        */
        } 
    },
    {action:'eliminar_persona',
        parameters:[
            {name:'operativo'         ,references:'operativos', typeName:'text'   , defaultValue: OPERATIVO },
            {name:'enc'               ,references:'tem'       , typeName:'text'    },
            {name:'hogar'                                     , typeName:'integer' },
            {name:'p0'                                        , typeName:'integer' },
            {name:'vacio?'                                    , typeName:'boolean' , defaultValue:false},
            {name:'nombre'                                    , typeName:'text' },
            {name:'edad'                                      , typeName:'integer' },
            {name:'confirma',label:'Confirma eliminacion total de los datos incluido F TIa? ', typeName:'boolean', defaultValue:false },
        ],
        //roles:['subcoordinador','coordinador','admin'],
        progress:true,
        coreFunction:async function(context, params){
            let rper = await context.client.query(
                `SELECT * FROM personas 
                  WHERE operativo=$1 and enc=$2 and hogar=$3 and p0=$4 `,
                [OPERATIVO, params.enc, params.hogar, params.p0 ]
            ).fetchUniqueRow();
            if(params.vacio && (rper.row.p3a ||rper.row.p3b|| rper.row.ti1||rper.row.ti2)){
                throw new Error('El registro de personas no está vacio')
            }
            //if(!params.vacio && !rper.row.p3a && !rper.row.ti1){
               // throw new Error('El registro de personas  está vacio')
            //}
            if( !params.vacio && (params.nombre==null &&rper.row.p1!=null
                ||params.nombre!=null && rper.row.p1==null
                ||!(params.nombre==null && rper.row.p1==null)
                ||params.nombre.toLowerCase().trim()!== rper.row.p1.toLowerCase().trim())){
                throw new Error('Dijo que el registro no esta vacio y el nombre no coincide')
            }
            if(!params.vacio && params.edad!== rper.row.p3b){
                throw new Error('Dijo que el registro no esta vacio y la edad no coincide')
            }
            if (!params.confirma){
                throw new Error('No confirmó Eliminacion Total de los datos de la persona!')
            }    
            try{ 
                await eliminar_data(context, 'personas',params)
                return "persona eliminada!";
            }catch(err){
                context.informProgress({message:JSON.stringify(err.message)});
                return "Error "
            }
        }        
    },
    {
        action:'eliminar_hogar',
        parameters:[
            {name:'operativo'         ,references:'operativos', typeName:'text'   , defaultValue: OPERATIVO },
            {name:'enc'               ,references:'tem'       , typeName:'text'    },
            {name:'hogar'             ,references:'personas'  , typeName:'integer' },
            {name:'vacio?'                                    , typeName:'boolean' , defaultValue:false},
            {name:'total de miembros con nombre'              , typeName:'integer' },
            {name:'edad de la persona 1'                      , typeName:'integer' },
            {name:'Confirma eliminacion de todos los datos incluido F TIa? ', typeName:'boolean', defaultValue:false },
        ],
        //roles:['subcoordinador','coordinador','admin'],
        progress:true,
        coreFunction:async function(context, params){
            let rhog = await context.client.query(
                `SELECT * FROM hogar left join personas
                  WHERE operativo=$1 and enc=$2 and hogar=$3 and p0$4`,
                [OPERATIVO, params.enc, params.hogar, params.p0 ]
            ).fetchUniqueRow();


            //await eliminar_data(context.be,context.client, 'personas',pk)
            return "Eliminacion hogar testeando!";
        }        
    },
    {
        action:'descargar_dispositivo',
        parameters:
            [{name:'encuestas', typeName:'jsonb'}],
        // bitacora:{always:true},
        coreFunction:async function(context, parameters){
            for(let encuesta of parameters.encuestas){
                await context.be.procedure.caso_guardar.coreFunction(context, {operativo:encuesta.ope, id_caso:encuesta.idCaso, datos_caso:encuesta.datosCaso})
                if(/h1$/.test(encuesta.idCaso)){
                    var enc = encuesta.idCaso.split('h')[0];
                    var cantHogares:number = encuesta.datosCaso.total_h?encuesta.datosCaso.total_h:1;
                    //TODO: usar funciones de seteo de estados 
                    await context.client.query(`
                        update tem
                            set dispositivo = null, cant_hogares=$3
                            where operativo=$1 and enc=$2`,
                        [encuesta.ope, enc, cantHogares]
                    ).execute();
                    //TODO: como el supervisor no tiene tipo de estado descargado quedaba en nulo
                    await context.client.query(`
                        update tem
                            set estado=(select estado from estados where rol = carga_rol and tipo_estado = 'descargado')
                            where operativo=$1 and enc=$2 and carga_rol <> 'supervisor'`,
                        [encuesta.ope, enc]
                    ).execute();
                }
            };
            return 'guardado';
        }
    },
    {
        action:'dispositivo_backup',
        parameters:
            [{name:'encuestas', typeName:'jsonb'}],
        coreFunction:async function(context, parameters){
            for(let encuesta of parameters.encuestas){
                await context.client.query(`
                    insert into formularios_backup (operativo, id_caso, datos_caso, fecha_hora)
                        values ($1,$2,$3,current_timestamp)`,
                    [encuesta.ope, encuesta.idCaso, encuesta.datosCaso]
                ).execute();
            };
            return 'guardado';
        }
    },
];

async function eliminar_data(context, ua,params){
    let pk_uas={}
    let uas=await context.client.query(
        `with recursive uas(operativo, unidad_analisis, profundidad, padre, ua_ant,  pk) as (
                          select ua.operativo, ua.unidad_analisis, 1 as profundidad, ua.padre, ua.padre ua_ant, null as pk
                            from unidad_analisis ua
                        union all
                          select uas.operativo, uas.unidad_analisis, profundidad+1, p.padre, p.unidad_analisis ua_ant, pk_agregada
                            from uas left join unidad_analisis p on p.unidad_analisis = uas.padre and p.operativo = uas.operativo
                            where p.unidad_analisis is not null
            )
            select operativo, unidad_analisis, orden, array_agg(pk order by profundidad desc) pk_padre-- from uas where pk is not null 
                , array_agg(ua_ant order by profundidad desc) ua_ancestros
                , case when count(pk)=0 then string_to_array(replace(pk_agregada,' ',''), ',') 
                       else array_cat(array_agg(pk order by profundidad desc),string_to_array(replace(pk_agregada,' ',''), ',')) end ua_pk
                from unidad_analisis ua join uas using(operativo, unidad_analisis)
                where pk is not null  or 1=(select count(*) from uas where uas.unidad_analisis=ua.unidad_analisis)    
                group by operativo, unidad_analisis, orden
                order by operativo, orden;
        `, []
    ).fetchAll()
    uas.rows.forEach(async function(row){
        pk_uas[row.unidad_analisis]=row.ua_pk
    })
    let xparams=[params.operativo]
    let condicion_pk= 'where operativo=$1 and '
    pk_uas[ua].forEach(function(field){
        xparams.push(params[field])
    })
    condicion_pk= condicion_pk + pk_uas[ua].map(function(f,i){return f+'=$'+(i+2)}).join(' and ')
    let ua_to_elim=await context.client.query(
        `with recursive ua_hijas  as
        (select * from unidad_analisis
            where unidad_analisis=$1
         union
            select ua.* from ua_hijas h join unidad_analisis ua on ua.padre=h.unidad_analisis and h.operativo=ua.operativo
        )
        select * from ua_hijas
        order by orden desc`, [ua]
    ).fetchAll()
    
    let vIdCaso=params.enc+'h'+params.hogar
    let be=context.be;
    let datos = await be.procedure.caso_traer.coreFunction(context, {operativo:params.operativo, id_caso:vIdCaso})
    await context.client.query(
        `insert into formularios_backup (operativo,id_caso,fecha_hora,datos_caso) 
            values($1,$2,current_timestamp,$3) 
        `, [params.operativo, vIdCaso, datos.datos_caso]
    ).execute()

    //VER si es mejor trabajar sobre el json    
    //armar condicion y parametros

    ua_to_elim.rows.forEach(async function(row){
        let strQ='delete from '+ context.be.db.quoteIdent(row.unidad_analisis)
            + ' ' + condicion_pk
        //where operativo=$1 and enc=$2 and hogar=$3 and p0=$4 and conyuge=$5
        await context.client.query(
            strQ, xparams
        ).execute()
    })
    return 'Listo'
}

//TODO: HACER MAQUINA DE ESTADOS
function tipoEstadoAnteriorAVerificado(rol: string) {
    let tipoEstado = 'descargado';
    if (rol == 'supervisor') {
        tipoEstado = 'asignado';
    }
    return tipoEstado;
}

async function setEstado(client: Client, op:string, enc:string, nuevoEstado:string|null) {
    // TODO: HACER aca LAS VALIDACIONES QUE CORRESPONDAN
    await client.query(`
        UPDATE tem
            set estado = $1
            WHERE operativo=$2 and enc=$3 
    `, [nuevoEstado, op, enc]).execute();
}

async function setEstadoViaTipoYRol(client:Client, op:string, enc:string, tipo_estado:string, rol:string) {
    const result = await client.query(`
                SELECT estado
                  FROM estados
                  WHERE rol = $1 AND tipo_estado = $2`, [rol, tipo_estado]).fetchUniqueValue();
    await setEstado(client, op, enc, result.value);
}

/**
 * Setea un tipo de estado via tipo dentro del mismo rol del estado anterior
 */
async function cambiarATipoEstadoDentroDelMismoRol(client: Client, op:string, enc:string, tipoEstadoDesde: string, tipoEstadoHacia: string) {
    // tomamos el rol del estado actual
    let temConEstado = await client.query(`SELECT tem.*, estados.tipo_estado, estados.rol 
                  FROM tem JOIN estados ON tem.estado = estados.estado
                  WHERE operativo=$1 and enc=$2
                `, [op, enc]).fetchUniqueRow();
    //para los estados que no tienen tipo_estado usamos el parametro tipoEstadoDesde como el "estado desde"
    if (temConEstado.row.tipo_estado != tipoEstadoDesde && temConEstado.row.estado != tipoEstadoDesde) {
        throw new Error(`Para poner en estado ${tipoEstadoHacia} debe estar en estado ${tipoEstadoDesde}.`);
    }
    setEstadoViaTipoYRol(client, op, enc, tipoEstadoHacia, temConEstado.row.rol)
    return 'listo';
}
async function blanquearEstado(client:Client, params: CoreFunctionParameters) {
    await setEstado(client, params.operativo,params.enc, null);
}
