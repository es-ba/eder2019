"use strict";
                
import {TableDefinition, TableContext} from "./types-eder";
import { changing } from "best-globals";
import {personas} from "./table-personas";

export function rama_ocupacion_madre(context:TableContext):TableDefinition {
    var permitidoEditar=context.user.rol==='admin'||context.user.rol==='procesamiento';
    var tableDef=personas(context);
    tableDef.name='rama_ocupacion_madre';
    tableDef.tableName='personas';
    tableDef.editable=permitidoEditar;
    tableDef.detailTables=[];
    var campos=['operativo', 'enc', 'hogar', 'p0','p1', 'ti1', 'eder14_1', 'rama_madre', 'obs_rama_madre', 'ocu_madre', 'obs_ocu_madre','eder14_7', 'eder14_7h', 'eder14_8', 'eder14_9', 'eder14_10']
    /*
    var fields_personas=tableDef.fields
    tableDef.fields=[]
    campos.forEach(campo=>{
        tableDef.fields.push(fields_personas[campo])
    });
    */
    tableDef.fields=tableDef.fields.filter(f=>campos.indexOf(f.name)>=0) 
    tableDef.fields.push({
        "name": "rama_descripcion_madre",
        "typeName": "text",
        "nullable": true,
        "inTable": false,
        "editable": false
    },{
        "name": "ocu_descripcion_madre",
        "typeName": "text",
        "nullable": true,
        "inTable": false,
        "editable": false
    });
    tableDef.sql=changing(tableDef.sql,{
        isTable:false,
        from:`(
            select operativo, enc, hogar,p0, p1, ti1, eder14_1, eder14_7, eder14_7h, eder14_8, eder14_9, eder14_10, rama_madre, r.descripcion rama_descripcion_madre, obs_rama_madre, ocu_madre, o.descripcion ocu_descripcion_madre, obs_ocu_madre  
            from personas 
              left join rama r on rama=rama_madre
              left join ocupacion o on ocupacion=ocu_madre
        )`,
        insertIfNotUpdate:false
        // postCreateSqls:`
        //     CREATE TRIGGER pers_unir_rama_ocu_trg before UPDATE OF rama1_madre,rama2_madre,  ON eder.personas FOR EACH ROW  EXECUTE PROCEDURE eder.pers_codif_rama_ocu_trg();
        // `
    });
    return tableDef;
};
