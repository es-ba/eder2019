"use strict";

import {TableDefinition, TableContext} from "./types-eder";

export function cupos(context:TableContext):TableDefinition {
    var admin = context.user.rol === 'admin';
    return {
        name: 'cupos',
        elementName: 'cupo',
        editable: admin,
        fields: [
            { name: "cohorte"      , typeName: "text" },
            { name: "zona"         , typeName: "text" },
            { name: "sexo"         , typeName: "text" },
            { name: "cupo"         , typeName: "integer" },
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
