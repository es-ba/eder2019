"use strict";

import { ProcedureDef } from "./types-eder";
import { TableDefinition, coreFunctionParameters, ProcedureContext, ForeignKey, CoreFunctionParameters, Client, ResultOneRow } from "backend-plus";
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
            {name:'nombre'    , label:'nombre del conyuge', typeName:'text'   , defaultValue: null},
            {name:'edad_de_p0'        , typeName:'integer' },            
            {name:'confirma' , label:'Confirma eliminacion total de los datos incluido el conyuge? ', typeName:'boolean', defaultValue:false },
        ],
        roles:['subcoordinador','coordinador','admin'],
        coreFunction: async function(context:ProcedureContext, params: coreFunctionParameters){
            await getAndCheckUAForPersonaChild(context, params, 'conyuge', 'eder8_2a');
            return await eliminar_data(context, params, 'conyuges')        
        }            
    },
    {action:'eliminar_hijo',
        parameters:[
            {name:'operativo'         ,references:'operativos', typeName:'text'   , defaultValue: OPERATIVO },
            {name:'enc'               ,references:'tem'       , typeName:'text'    },
            {name:'hogar'                                     , typeName:'integer' },
            {name:'p0'                                        , typeName:'integer' },
            {name:'hijo'                                      , typeName:'integer' },
            {name:'nombre'    , label:'nombre del hijo'   , typeName:'text'   , defaultValue: null},
            {name:'edad_de_p0'        , typeName:'integer' },
            {name:'confirma' , label:'Confirma eliminacion total de los datos incluido el hijo? ', typeName:'boolean', defaultValue:false },
        ],
        roles:['subcoordinador','coordinador','admin'],
        progress:true,
        coreFunction:async function(context:ProcedureContext, params: coreFunctionParameters){
            await getAndCheckUAForPersonaChild(context, params, 'hijo', 'eder10_2a')
            return await eliminar_data(context, params, 'hijos');
        }
    },
    {action:'eliminar_persona',
        parameters:[
            {name:'operativo'         ,references:'operativos', typeName:'text'   , defaultValue: OPERATIVO },
            {name:'enc'               ,references:'tem'       , typeName:'text'    },
            {name:'hogar'                                     , typeName:'integer' },
            {name:'p0'         , label:'p0 a eliminar'                                     , typeName:'integer' },
            {name:'nombre'     , label:'nombre del p0 a eliminar'                                 , typeName:'text', defaultValue: null},
            {name:'edad_de_p0' , label:'edad del p0 a eliminar'                                      , typeName:'integer', defaultValue: null },
            {name:'confirma'   , label:'Confirma eliminacion total de los datos incluido F TIa y Retro? ', typeName:'boolean', defaultValue:false },
        ],
        roles:['subcoordinador','coordinador','admin'],
        progress:true,
        coreFunction:async function(context:ProcedureContext, params: coreFunctionParameters){
            await getAndCheckForPersona(context, params);
            return await eliminar_data(context, params, 'personas');
        }        
    },
    {
        action:'eliminar_hogar',
        parameters:[
            {name:'operativo'         ,references:'operativos', typeName:'text'   , defaultValue: OPERATIVO },
            {name:'enc'               ,references:'tem'       , typeName:'text'    },
            {name:'hogar'             , label:'hogar a eliminar', references:'personas'  , typeName:'integer' },
            {name:'total_filas_chom', label:'total de filas del CHo-M del hogar a eliminar'              , typeName:'integer' },
            {name:'edad_persona_1', label:'edad de la persona 1 del hogar a eliminar'                      , typeName:'integer' },
            {name:'confirma'  ,label:'Confirma eliminación total de los datos incluido el hogar? ', typeName:'boolean', defaultValue:false },
        ],
        roles:['subcoordinador','coordinador','admin'],
        progress:true,
        coreFunction:async function(context:ProcedureContext, params: coreFunctionParameters){
            await getAndCheckForHogar(context, params);
            return await eliminar_data(context, params, 'hogares');
        }        
    },
    {
        action:'intercambiar_personas',
        parameters:[
            {name:'operativo'         ,references:'operativos', typeName:'text'   , defaultValue: OPERATIVO },
            {name:'enc'               ,references:'tem'       , typeName:'text'    },
            {name:'hogar'             , label:'hogar del cual intercambiar personas (se actualizarán también m_selec, respond)', references:'personas'  , typeName:'integer' },
            {name:'total_filas_chom', label:'total de filas del CHo-M del hogar (para verificación)'              , typeName:'integer' },
            {name:'primer_p0_a_int', label:'primer p0 a intercambiar'                      , typeName:'integer' },
            {name:'edad_primer_p0', label:'edad del primer p0 a intercambiar'                      , typeName:'integer' },
            {name:'segundo_p0_a_int', label:'segundo p0 a intercambiar'                      , typeName:'integer' },
            {name:'edad_segundo_p0', label:'edad del segundo p0 a intercambiar'                      , typeName:'integer' },
            {name:'confirma'  ,label:'Confirma intercambio entre el primer y segundo p0 ingresados? (se actualizarán también ti3 si corresponde)', typeName:'boolean', defaultValue:false },
        ],
        roles:['subcoordinador','coordinador','admin'],
        progress:true,
        coreFunction:async function(context:ProcedureContext, params: coreFunctionParameters){
            await getAndCheckForHogar(context, params);
            if (!params.confirma){
                throw new Error('No confirmó el intercambio')
            }

            // validations
            const validP0Query=`SELECT p0,p3b, pi3, m_selec, respond FROM hogares join personas using (operativo, enc, hogar) p WHERE p.operativo=$1 and p.enc=$2 and p.hogar=$3 and p.p0=$4`
            await context.client.query(validP0Query,[OPERATIVO, params.enc, params.hogar, params.primer_p0_a_int]).fetchUniqueRow();
            await context.client.query(validP0Query,[OPERATIVO, params.enc, params.hogar, params.segundo_p0_a_int]).fetchUniqueRow();
            
            // checkear ambas edades
            const firstPerson = (await context.client.query(validP0Query,[OPERATIVO, params.enc, params.hogar, params.primer_p0_a_int]).fetchUniqueRow()).row;
            if (params.edad_primer_p0 !== firstPerson.p3b) {
                throw new Error('Error, la edad de la primer persona a intercambiar no concide!');
            }
            const secondPerson = (await context.client.query(validP0Query,[OPERATIVO, params.enc, params.hogar, params.segundo_p0_a_int]).fetchUniqueRow()).row;
            if (params.edad_segundo_p0 !== secondPerson.p3b) {
                throw new Error('Error, la edad de la segunda persona a intercambiar no concide!');
            }
            
            //busco un p0 libre
            let pibotP0 = 98722789;
            let busy = true;
            while (busy) {
                let queryResult = await context.client.query(`SELECT p0 FROM personas WHERE p0=$1`,[pibotP0]).fetchOneRowIfExists();
                if (queryResult.rowCount == 0){
                    busy = false;
                } else {
                    pibotP0++;
                }
            }
            
            // first p0 to pibot
            await context.client.query(`
                UPDATE personas
                  set p0 = $4
                  where operativo=$1 and enc=$2 and hogar=$3 and p0=$5`,
                [OPERATIVO, params.enc, params.hogar, pibotP0, params.primer_p0_a_int]
            ).execute();

            // second p0 to first
            await context.client.query(`
                UPDATE personas
                  set p0 = $4
                  where operativo=$1 and enc=$2 and hogar=$3 and p0=$5`,
                [OPERATIVO, params.enc, params.hogar, params.primer_p0_a_int, params.segundo_p0_a_int]
            ).execute();

            // pibot p0 to second
            await context.client.query(`
                UPDATE personas
                  set p0 = $4
                  where operativo=$1 and enc=$2 and hogar=$3 and p0=$5`,
                [OPERATIVO, params.enc, params.hogar, params.segundo_p0_a_int, pibotP0]
            ).execute();

            //update TIA respondente (ti3)
            if (firstPerson.ti3){
                await context.client.query(`
                    UPDATE personas
                      set ti3 = $4
                      where operativo=$1 and enc=$2 and hogar=$3 and p0=$4`,
                   [OPERATIVO, params.enc, params.hogar, params.primer_p0_a_int]
                ).execute();
            }
            if (secondPerson.ti3){
                await context.client.query(`
                    UPDATE personas
                      set ti3 = $4
                      where operativo=$1 and enc=$2 and hogar=$3 and p0=$4`,
                   [OPERATIVO, params.enc, params.hogar, params.segundo_p0_a_int]
                ).execute();
            }

            //update m_selec and respond
            let newMSelec, newRespond;
            if (firstPerson.m_selec == params.primer_p0_a_int){
                newMSelec=params.segundo_p0_a_int;
            } else if (firstPerson.m_selec == params.segundo_p0_a_int){
                newMSelec=params.primer_p0_a_int;
            } 
            if (firstPerson.respond == params.primer_p0_a_int){
                newRespond=params.segundo_p0_a_int;
            } else if (firstPerson.m_selec == params.segundo_p0_a_int){
                newRespond=params.primer_p0_a_int;
            } 

            if (firstPerson.m_selec != newMSelec || firstPerson.respond != newRespond){
                await context.client.query(`
                    UPDATE hogares
                      set 
                        m_selec = $4,
                        respond = $5
                      where operativo=$1 and enc=$2 and hogar=$3`,
                   [OPERATIVO, params.enc, params.hogar, newMSelec, newRespond]
                ).execute();
            }


        }        
    },
    {action:'combinar_personas',
        parameters:[
            {name:'operativo'         ,references:'operativos', typeName:'text'   , defaultValue: OPERATIVO },
            {name:'enc'               ,references:'tem'       , typeName:'text'    },
            {name:'hogar'                                     , typeName:'integer' },
            {name:'p0_chom'   , label:'p0 con datos en CHO-M a salvar (el TI-A para este p0 se perderá)', typeName:'integer' },
            {name:'nombre_chom'                             , typeName:'text'       },
            {name:'edad_chom'                               , typeName:'integer'    },
            {name:'p0_tia'    , label:'p0 con datos en TI-A a salvar (se perderá el chom para este p0)'   , typeName:'integer' },
            {name:'nombre_entrevistado_tia', typeName:'text'     , defaultValue:null},
            {name:'annio_nacimiento_tia'   , label:'Año nacimiento en TI-A', typeName:'integer'  , defaultValue:null},
            {name:'confirma'  ,label:'Confirma la combinación de chom y TI-A en una sola persona? se eliminarán datos', typeName:'boolean', defaultValue:false },
        ],
        roles:['subcoordinador','coordinador','admin'],
        progress:true,
        coreFunction:async function(context, params){
            let chomResult = await context.client.query(
                `SELECT * FROM personas 
                  WHERE operativo=$1 and enc=$2 and hogar=$3 and p0=$4 `,
                [OPERATIVO, params.enc, params.hogar, params.p0_chom ]
            ).fetchOneRowIfExists();
            if(chomResult.rowCount==0){
                throw new Error('No se encuentra la persona '+params.p0_chom)
            }
            const chomRow = chomResult.row;

            let tiaResult = await context.client.query(
                `SELECT * FROM personas 
                  WHERE operativo=$1 and enc=$2 and hogar=$3 and p0=$4 `,
                [OPERATIVO, params.enc, params.hogar, params.p0_tia ]
            ).fetchOneRowIfExists();
            if(tiaResult.rowCount==0){
                throw new Error('No se encuentra la persona '+params.p0_tia)
            }
            const tiaRow = tiaResult.row;

            //validación chom
            if(params.nombre_chom!==chomRow.p1){
                throw new Error('El nombre de chom no coincide')
            }
            if(params.edad_chom!== chomRow.p3b){
                throw new Error('La edad de chom no coincide')
            }
            if (!chomRow.p1 && !chomRow.p2){
                throw new Error('preguntas p1, p2  vacias en chom!')
            }

            //validacion tia
            if(params.nombre_entrevistado_tia!==tiaRow.ti2){
                throw new Error('El nombre del entrevistado del tia no coincide')
            }
            if(params.annio_nacimiento_tia!== tiaRow.eder1_1annio){
                throw new Error('El año de nacimiento del tia no coincide')
            }
            
            if (!params.confirma){
                throw new Error('No confirmó combinación de personas!')
            }
            const vars = ['p1', 'p2','p3a','p3b','seleccion','p4','e2','e6a','e12a','e13','e16a'];
            const setClause=vars.map(varName=> varName +'= e.'+varName).join(',\n')
            // paso 1: actualizar tia con datos chom 
            await context.client.query(
                `Update personas p set 
                        ${setClause}
                        from personas e 
                        where
                            p.operativo=e.operativo and
                            p.enc=e.enc             and
                            p.hogar=e.hogar         and
                            p.operativo=$1          and 
                            p.enc=$2                and 
                            p.hogar=$3              and 
                            p.p0=$4                 and 
                            e.p0=$5   ;
                `, [params.operativo, params.enc, params.hogar, params.p0_tia, params.p0_chom]
            ).execute();
            // paso 2: borrar p0 del chom 
            await context.client.query(
                'delete from personas where operativo = $1 and enc = $2 and hogar=$3 and p0=$4'
                    , [params.operativo, params.enc, params.hogar, params.p0_chom]
            ).execute();
            // paso 3: actualizar p0 del tia con el p0 que tenia el chom borrado
            await context.client.query(
                'update personas set p0=$1  where operativo = $2 and enc = $3 and hogar=$4 and p0=$5', 
                [params.p0_chom, params.operativo, params.enc, params.hogar, params.p0_tia ]).execute();
            
            return "P0 queda completo y chom se elimino"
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

async function getAndCheckForHogar(context: ProcedureContext, params: CoreFunctionParameters) {
    let queryResult = await context.client.query(
        `SELECT p.p3b, (select count(*) from personas h WHERE h.operativo=$1 and h.enc=$2 and h.hogar=$3) as count_chom_rows, h.*
         FROM hogares h left join personas p using (operativo, enc, hogar)
         WHERE h.operativo=$1 and h.enc=$2 and h.hogar=$3 and p.p0=1`,
        [OPERATIVO, params.enc, params.hogar]
    ).fetchOneRowIfExists();
    
    if (queryResult.rowCount == 0) {
        throw new Error('Error, no se encontró ningún hogar para los datos ingresados');
    }
    const row = queryResult.row;
    
    if (params.edad_persona_1 && params.edad_persona_1 !== row.p3b) {
        throw new Error('Error, la edad de la persona 1 no concide!');
    }
    
    if (params.total_filas_chom !== row.count_chom_rows) {
        throw new Error('Error, la cantidad de filas del CHo-M ingresada no concide!');
    }
}
async function getAndCheckForPersona(context: ProcedureContext, params: CoreFunctionParameters) {
    let queryResult = await context.client.query(
        `SELECT * FROM personas WHERE operativo=$1 and enc=$2 and hogar=$3 and p0=$4 `,
         [OPERATIVO, params.enc, params.hogar, params.p0]
    ).fetchOneRowIfExists();
    checkPersona(queryResult, 'persona', params, 'p1');
}

async function getAndCheckUAForPersonaChild(context: ProcedureContext, params: CoreFunctionParameters, uaSingular:string, fieldNameForNombre:string) {
    let queryResult = await context.client.query(
        `SELECT * FROM ${uaSingular}s join personas p using(operativo, enc,hogar,p0)
         WHERE p.operativo=$1 and p.enc=$2 and p.hogar=$3 and p.p0=$4 and ${uaSingular}=$5`,
        [params.operativo, params.enc, params.hogar, params.p0, params[uaSingular]]
    ).fetchOneRowIfExists();
    checkPersona(queryResult, uaSingular, params, fieldNameForNombre);
}

function checkPersona(queryResult: ResultOneRow, uaSingular: string, params: CoreFunctionParameters, fieldNameForNombre: string) {
    if (queryResult.rowCount == 0) {
        throw new Error('Error, no se encontró ningún ' + uaSingular + ' para los datos ingresados');
    }
    const row = queryResult.row;
    if (params.edad_de_p0 !== row.p3b) {
        throw new Error('Error, la edad del p0 no concide!');
    }
    if (params.nombre !== row[fieldNameForNombre]) {
        throw new Error('Error, el nombre del ' + uaSingular + ' no concide!');
    }
}

async function eliminar_data(context:ProcedureContext, params:coreFunctionParameters, uaName: string){
    if (!params.confirma){
        throw new Error('No confirmó Eliminacion Total de los datos de '+ uaName)
    }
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
                    else array_cat(array_agg(pk order by profundidad desc),string_to_array(replace(pk_agregada,' ',''), ',')) end ua_pks
                from unidad_analisis ua join uas using(operativo, unidad_analisis)
                where pk is not null  or 1=(select count(*) from uas where uas.unidad_analisis=ua.unidad_analisis)    
                group by operativo, unidad_analisis, orden
                order by operativo, orden;
        `, []
    ).fetchAll()
    let uaPks=uas.rows.find(row=>row.unidad_analisis == uaName).ua_pks;

    let xparams=[params.operativo].concat(uaPks.map(uaPk => params[uaPk]))
    let condicion_pk = ' where operativo=$1 and ' + uaPks.map((pk:string,i:number) => pk+'=$'+(i+2)).join(' and ')
    let ua_to_elim=await context.client.query(
        `with recursive ua_hijas  as
        (select * from unidad_analisis
            where unidad_analisis=$1
        union
            select ua.* from ua_hijas h join unidad_analisis ua on ua.padre=h.unidad_analisis and h.operativo=ua.operativo
        )
        select * from ua_hijas
        order by orden desc`, [uaName]
    ).fetchAll()
    
    let vIdCaso=params.enc+'h'+params.hogar
    let datos = await context.be.procedure.caso_traer.coreFunction(context, {operativo:params.operativo, id_caso:vIdCaso})
    await context.client.query(
        `insert into formularios_backup (operativo,id_caso,fecha_hora,datos_caso) 
            values($1,$2,current_timestamp,$3) 
        `, [params.operativo, vIdCaso, datos.datos_caso]
    ).execute()

    //VER si es mejor trabajar sobre el json    
    //armar condicion y parametros
    ua_to_elim.rows.forEach(async function(row){
        //where operativo=$1 and enc=$2 and hogar=$3 and p0=$4 and conyuge=$5
        await context.client.query('delete from ' + context.be.db.quoteIdent(row.unidad_analisis) + condicion_pk, xparams).execute()
    })
    return "elemento eliminado de tabla "+ uaName;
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
