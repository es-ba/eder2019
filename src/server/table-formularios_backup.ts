"use strict";

import {TableDefinition, TableContext} from "./types-eder";

export function formularios_backup(context:TableContext):TableDefinition {
    var admin=context.user.rol==='admin';
    var tableDef:TableDefinition={   
        name:'formularios_backup',
        editable:admin,
        fields:[
            {name:"operativo"         , typeName:'text'      },
            {name:"id_caso"           , typeName:'text'      },
            {name:"fecha_hora"        , typeName: 'timestamp'},
            {name:"datos_caso"        , typeName:'jsonb'     },
        ],
        primaryKey:['operativo','id_caso',"fecha_hora"]
    };
    return tableDef;
}