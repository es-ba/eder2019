"use strict";

import {TableDefinition, TableContext} from "./types-eder";

export function tem_estados(context:TableContext):TableDefinition {
    var admin = context.user.rol==='admin';
    return {
        name:'tem_estados',
        elementName:'cambio de estado de la tem',
        editable:admin,
        fields:[
            {name:'operativo'       , typeName:'text'   },
            {name:'carga_fecha'     , typeName:'date'   },
            {name:'carga_persona'   , typeName:'integer'},
            {name:'enc'             , typeName:'text'   },
            {name:'carga_rol'       , typeName:'text'   },
        ],
        primaryKey:['operativo', 'carga_fecha', 'carga_persona', 'enc'],
        foreignKeys:[
            {references:'tem'     , fields:['operativo','enc']},
            {references:'roles'   , fields:[{source:'carga_rol'    , target:'rol'}]},
            {references:'personal', fields:[{source:'carga_persona', target:'persona'}]},
        ],
    };
}

