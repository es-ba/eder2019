"use strict";

import {TableDefinition, TableContext} from "./types-eder";

export function estados(context:TableContext):TableDefinition {
    var admin = context.user.rol === 'admin';
    return {
        name: 'estados',
        elementName: 'estado',
        editable: admin,
        fields: [
            { name: "estado"         , typeName: "text"    },
            { name: "orden"          , typeName: "integer" },
            { name: "nombre"         , typeName: "text"    ,isName:true},
            { name: "editable"       , typeName: "boolean" },
            { name: "en_dispositivo" , typeName: "boolean" },
            { name: "es_carga"       , typeName: "boolean" },
        ],
        primaryKey: ['estado'],
        detailTables:[
            {table:'estados_roles',fields:['estado'], abr:'R'}
        ],
    };
}
