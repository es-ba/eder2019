"use strict";
                
import {TableDefinition, TableContext} from "./types-eder";
//import { changing } from "best-globals";
import {personas} from "./table-personas";

export function rama_ocupacion_padre(context:TableContext):TableDefinition {
    var permitidoEditar=context.user.rol==='admin'||context.user.rol==='procesamiento';
    var tableDef=personas(context);
    tableDef.name='rama_ocupacion_padre';
    tableDef.tableName='personas';
    tableDef.editable=permitidoEditar;
    tableDef.detailTables=[];
    var campos=['operativo', 'enc', 'hogar', 'p0','p1', 'ti1','eder13_1', 'rama_padre', 'rama_descripcion_padre', 'obs_rama_padre','eder13_7', 'eder13_7h', 'eder13_8', 'eder13_9', 'eder13_10']
    /*
    var fields_personas=tableDef.fields
    tableDef.fields=[]
    campos.forEach(campo=>{
        tableDef.fields.push(fields_personas[campo])
    });
    */
    tableDef.fields=tableDef.fields.filter(f=>campos.indexOf(f.name)>=0) 
    tableDef.fields.push({
        "name": "rama_descripcion_padre",
        "typeName": "text",
        "nullable": false,
        "inTable":false,
        "editable": false
    });
    tableDef.sql={
        isTable:false,
        from:`(
            select operativo, enc, hogar,p0, p1, ti1, eder13_1, eder13_7, eder13_7h, eder13_8, eder13_9, eder13_10, rama_padre, rama_descripcion rama_descripcion_padre, obs_rama_padre 
            from personas 
              left join (
                        select rama, descripcion rama_descripcion
                            from rama
                    ) r on rama=rama_padre
        )`,
        // postCreateSqls:`
        //     CREATE TRIGGER pers_unir_rama_ocu_trg before UPDATE OF rama1_padre,rama2_padre,  ON eder.personas FOR EACH ROW  EXECUTE PROCEDURE eder.pers_codif_rama_ocu_trg();
        // `
    };
    return tableDef;
};
