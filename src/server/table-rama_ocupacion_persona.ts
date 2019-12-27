"use strict";
                
import {TableDefinition, TableContext} from "./types-eder";
//import { changing } from "best-globals";
import { annios_personas } from "table-annios_personas";

export function rama_ocupacion_persona(context:TableContext):TableDefinition {
    var permitidoEditar=context.user.rol==='admin'||context.user.rol==='procesamiento';
    var tableDef=annios_personas(context);
    tableDef.name='rama_ocupacion_persona';
    tableDef.tableName='personas';
    tableDef.editable=permitidoEditar;
    tableDef.detailTables=[];
    var campos=['operativo', 'enc', 'hogar', 'p0', 'edad','p1', 'ti1','eder13_1', 'rama1_persona', 'rama2_persona', 'rama_persona', 'obs_rama_persona','eder13_7', 'eder13_8', 'eder13_9', 'eder13_10']
    /*
    var fields_personas=tableDef.fields
    tableDef.fields=[]
    campos.forEach(campo=>{
        tableDef.fields.push(fields_personas[campo])
    });
    */
    tableDef.fields=tableDef.fields.filter(f=>campos.indexOf(f.name)>=0) 
    tableDef.fields.push({
        "name": "rama_descripcion_persona",
        "typeName": "text",
        "nullable": false,
        "inTable":false,
        "editable": false
    });
    tableDef.sql={
        isTable:false,
        from:`(
            select operativo, enc, hogar,p0, p1, ti1, eder13_1, eder13_7, eder13_8, eder13_9, eder13_10, rama1_persona, rama2_persona,rama_persona, rama_descripcion rama_descripcion_persona, obs_rama_persona 
            from personas 
              left join (
                        select rama, descripcion rama_descripcion
                            from rama
                    ) r on rama=rama_persona
        )`,
        postCreateSqls:`
            CREATE TRIGGER pers_unir_rama_ocu_trg before UPDATE OF rama1_persona,rama2_persona,  ON eder.personas FOR EACH ROW  EXECUTE PROCEDURE eder.pers_codif_rama_ocu_trg();
        `
    };
    return tableDef;
};
