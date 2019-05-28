"use strict";

import {TableDefinition, TableContext} from "./types-eder";

export function comunas(context:TableContext):TableDefinition {
    var admin = context.user.rol === 'admin';
    return {
        name: 'comunas',
        elementName: 'comuna',
        editable: admin,
        fields: [
            { name: "comuna"       , typeName: "text" },
            { name: "zona"         , typeName: "text" },
        ],
        primaryKey: ['comuna'],
        foreignKeys:[
            {references:'zonas'  , fields:['zona']},
        ],
    };
}
