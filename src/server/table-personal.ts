"use strict";

import {TableDefinition, TableContext} from "./types-eder";

export function personal(context:TableContext):TableDefinition {
    var admin = context.user.rol === 'admin';
    return {
        name: 'personal',
        elementName: 'persona',
        editable: admin,
        fields: [
            { name: "persona"     , typeName: "integer" },
            { name: "nombre"      , typeName: "text"    ,isName:true},
            { name: "apellido"    , typeName: "text"    ,isName:true},
            { name: "rol"         , typeName: "text"    },
            { name: "cuit"        , typeName: "text"    },
            { name: "usuario"     , typeName: "text"    },
            { name: "activo"      , typeName: "boolean" },
        ],
        primaryKey: ['persona'],
        detailTables:[
        ],
    };
}
