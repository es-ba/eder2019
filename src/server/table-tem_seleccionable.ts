"use strict";

import {TableDefinition, TableContext} from "./types-eder";

import {tem} from "./table-tem";

export function tem_seleccionable(context:TableContext):TableDefinition {
    var tableDef=tem(context);
    tableDef.name='tem_seleccionable';
    tableDef.tableName='tem';
    tableDef.editable=true;
    tableDef.detailTables=[];
    tableDef.fields.unshift({name: "seleccionar", editable:true, typeName:'boolean', /*serverSide:true,*/ inTable:false, clientSide:'seleccionarCaso'});
    tableDef.sql={
        isTable:false,
        // fields:{
        //     seleccionar:{
        //         expr:`(null)`
        //     }
        // }
    };
    return tableDef;
}