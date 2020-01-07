"use strict";
                
import {TableDefinition, TableContext} from "./types-eder";
import { changing } from "best-globals";
import { annios_personas } from "./table-annios_personas";

export function rama_ocupacion_persona(context:TableContext):TableDefinition {
    var permitidoEditar=context.user.rol==='admin'||context.user.rol==='procesamiento';
    var tableDef=annios_personas(context);
    tableDef.name='rama_ocupacion_persona';
    tableDef.tableName='annios_personas';
    tableDef.editable=permitidoEditar;
    tableDef.detailTables=[];
    var campos=['operativo', 'enc', 'hogar', 'p0', 'edad','p1', 'ti1', 'eder5_3', 'rama', 'obs_rama','ocu', 'obs_ocu','eder5_3h', 'eder5_4','eder5_5','eder5_8']
    tableDef.fields=tableDef.fields.filter(f=>campos.indexOf(f.name)>=0) 
    
    tableDef.fields.push({
        "name": "rama_descripcion",
        "typeName": "text",
        "nullable": true,
        "inTable": false,
        "editable": false
    },{
        "name": "ocu_descripcion",
        "typeName": "text",
        "nullable": true,
        "inTable": false,
        "editable": false
    });
    tableDef.sql=changing(tableDef.sql,{
        isTable:false,
        from:`(
            select operativo, enc, hogar,p0, edad, eder5_3, eder5_3h, eder5_4, eder5_5, eder5_8 , ap.rama, r.descripcion rama_descripcion, obs_rama, ocu, o.descripcion ocu_descripcion , obs_ocu
            from annios_personas ap 
              left join rama r using(rama)
              left join ocupacion o on ocupacion=ocu
        )`,
        insertIfNotUpdate:false
        // postCreateSqls:`
        //     CREATE TRIGGER pers_unir_rama_ocu_trg before UPDATE OF rama1_persona,rama2_persona,  ON eder.annios_personas FOR EACH ROW  EXECUTE PROCEDURE eder.pers_codif_rama_ocu_trg();
        // `
    });
    return tableDef;
};
