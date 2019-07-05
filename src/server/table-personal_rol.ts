"use strict";

import {TableDefinition, TableContext} from "./types-eder";

export function personal_rol(context:TableContext):TableDefinition {
    var admin = context.user.rol==='admin' || context.user.rol==='coordinador'  || context.user.rol==='subcoordinador' ; 
    return {
        name: 'personal_rol',
        elementName: 'rol de la persona',
        editable: admin,
        fields: [
            { name: "persona"     , typeName: "integer" },
            { name: "rol"         , typeName: "text"    },
        ],
        primaryKey: ['persona','rol'],
        foreignKeys:[
            {references:'personal', fields:['persona']},
            {references:'roles'   , fields:['rol']    },
        ]
    };
}
