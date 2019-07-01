"use strict";

import {TableDefinition, TableContext} from "./types-eder";

import {tem} from "./table-tem";

export function carga_tem(context:TableContext):TableDefinition {
    var tableDef=tem(context);
    tableDef.name='carga_tem';
    tableDef.tableName='tem';
    tableDef.editable=true;
    tableDef.detailTables=[];
    tableDef.fields.push({name: "his_persona", typeName:'integer', inTable:false});
    tableDef.fields.push({name: "his_rol"    , typeName:'text'   , inTable:false});
    tableDef.fields.push({name: "his_fecha"  , typeName:'date'   , inTable:false});
    tableDef.sql={
        from:`(
            select tem.*, 
                e.carga_persona as his_persona, 
                e.carga_rol     as his_rol,
                e.carga_fecha   as his_fecha
              from ${tableDef.sql.from} tem inner join tem_estados e using(operativo, enc)
        )`
    };
    return tableDef;
}