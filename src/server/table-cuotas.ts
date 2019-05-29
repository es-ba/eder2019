"use strict";

import {TableDefinition, TableContext} from "./types-eder";

export function cuotas(context:TableContext):TableDefinition {
    var admin = context.user.rol === 'admin';
    return {
        name: 'cuotas',
        elementName: 'cuota',
        editable: admin,
        fields: [
            { name: "zona"         , typeName: "text" },
            { name: "cohorte"      , typeName: "text" },
            { name: "sexo"         , typeName: "text" },
            { name: "cuota"       , typeName: "integer" },
            { name: "realizado"    , typeName: "integer" },
            { name: "no_realizado" , typeName: "integer" },
            { name: "autorizado"   , typeName: "integer" },
        ],
        primaryKey: ['cohorte','zona','sexo'],
        foreignKeys:[
            {references:'cohortes', fields:['cohorte']},
            {references:'zonas'   , fields:['zona'   ]},
            {references:'sexo'    , fields:['sexo'   ]},
        ],
    };
}
